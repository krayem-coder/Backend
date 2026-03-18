const { validateEmail } = require("../utiles/validate.user");
const bcrypt = require("bcryptjs");
const User = require("../models/Users");
const jwt = require("jsonwebtoken"); 
const JWT_SECRET = process.env.JWT_SECRET ;// Clé secrète pour signer les tokens JWT, à stocker dans une variable d'environnement en production pour des raisons de sécurité
let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Sarah" },
];

// exports.getAll = (req, res) => res.json(users);

//Read Data (Find) Get all users
exports.getAll = async (req, res) => {
  const users = await User.find(); // ya9ra les données dynamique mel base de données
  res.json(users);
};

// static data
// exports.getOne = (req, res) => {
//   const user = users.find((u) => u.id == req.params.id);
//   if (!user) return res.status(404).json({ message: "Not found" });
//   res.json(user);
// };
// dynamic data
exports.getOne = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "Not found" });
  res.json(user);
};
exports.create = async (req, res) => {
  // const user = { id: users.length + 1, name: req.body.name };
  // users.push(user);
  // res.status(201).json(user);
  const user = await User.create(req.body);
  res.json(user);
};

// exports.update = (req, res) => {
//   const user = users.find((u) => u.id == req.params.id);
//   if (!user) return res.status(404).json({ message: "Not found" });
//   user.name = req.body.name;
//   res.json(user);
// };
// Update user

exports.update = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }, // pour retourner le document mis à jour au lieu de l'ancien*** new:false retourne l'ancien document avant la mise à jour, tandis que new:true retourne le document mis à jour après la mise à jour. Par défaut, Mongoose retourne l'ancien document (new: false).
  );
  res.json(user);
};

// exports.remove = (req, res) => {
//   users = users.filter((u) => u.id != req.params.id);
//   res.json({ message: "Deleted" });
// };
// Delete user
exports.remove = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};
// en téte de la route on a mis /signup
// create new user

// verifier si l'email existe déjà
// creer le user

exports.signUp = async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }
  if (!validateEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }
  const hashedPassword = await bcrypt.hash(password, 10); // 10 est le nombre de rounds de salage, plus il est élevé, plus le hash sera sécurisé mais prendra plus de temps à générer. En général, 10 est un bon compromis entre sécurité et performance.
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role,
  });
  res.status(201).json(user);
};
// en téte de la route on a mis /signup = login
// email + password fil request body
// verifier si l'email existe
// comparer le mot de passe fourni avec le mot de passe hashé dans la base de données en utilisant bcrypt.compare
// si les informations d'identification sont valides, retourner une réponse de succès (par exemple, un token JWT ou un message de bienvenue)
// sinon, retourner une réponse d'erreur (par exemple, "Invalid email or password")
exports.signIn = async (req, res) => {
  const { email, password } = req.body;
  const user = await  User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "user not found"});
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(404).json({ message: "Invalid password" }); 
  }
  const token = jwt.sign({ id: user._id, role: user.role}, JWT_SECRET, { expiresIn: "1h" });
  jwt.verify(token, process.env.JWT_SECRET);
  res.json({ message: "Login successful", token });
};
// en téte de la route logout
// req header authorization: Bearer token
// verifier le token s'il existe et s'il est valide
// extraction du token du header Authorization
// ajouter token à une liste de tokens invalidés (blacklist) pour empêcher son utilisation future
const blacklist = new Set(); // Utilisation d'un Set pour stocker les tokens invalidés, ce qui permet une vérification rapide de l'existence d'un token dans la blacklist
exports.logout = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }
  const token = authHeader.split(" ")[1]; // "Bearer token
  blacklist.add(token);
  console.log("Blacklist:", blacklist); // Affiche la blacklist pour vérifier que le token a été ajouté
  res.json({ message: "Logout successful" });
};
