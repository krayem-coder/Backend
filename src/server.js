// const express = require("express");
// const app = express();
// app.use(express.json());
// // end header

// app.get("/", (req, res) => {
//   res.json({ message: "API is working" });
// });
// let users = [
//   { id: 1, name: "John" },
//   { id: 2, name: "Sarah" },
// ];
// app.get("/users", (req, res) => {
//   res.json(users);
// });
// app.post("/api/users", (req, res) => {
//   const newUser = {
//     id: users.length + 1,
//     name: req.body.name,
//   };

//   users.push(newUser);

//   res.status(201).json(newUser);
// });
// app.get("/api/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   const user = users.find((u) => u.id === id);
//   if (!user) return res.status(404).json({ message: "Not found" });
//   res.json(user);
// });
// app.put("/api/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const user = users.find((u) => u.id === id);

//   if (!user) return res.status(404).json({ message: "Not found" });

//   user.name = req.body.name;

//   res.json(user);
// });
// app.delete("/api/users/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   users = users.filter((u) => u.id !== id);

//   res.json({ message: "Deleted" });
// });

// // footer
// const PORT = 3000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
require("dotenv").config();
const express = require("express");
const userRoutes = require("./routes/user.routes");
const tableRoutes = require("./routes/table.routes");
const mongoose = require("mongoose");
const reservationRoutes = require("./routes/reser.routes");  

const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/tables", tableRoutes);
app.use("/api/reservations", reservationRoutes)   ;

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
