const User = require("../models/Users");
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
