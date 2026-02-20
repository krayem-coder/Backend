const Table = require("../models/Table");
let tables = [
  { id: 1, name: "Table 1", capacity: 4 },
  { id: 2, name: "Table 2", capacity: 6 },
];
// exports.getAll = (req, res) => res.json(tables);
// Get all tables
exports.getAll = async (req, res) => {
  const tables = await Table.find();
  res.json(tables);
};

exports.getOne = (req, res) => {
  const table = tables.find((t) => t.id == req.params.id);
  if (!table) return res.status(404).json({ message: "Not found" });
  res.json(table);
};

// exports.create = (req, res) => {
//   const table = {
//     id: tables.length + 1,
//     name: req.body.name,
//     capacity: req.body.capacity,
//   };

//   tables.push(table);
//   res.status(201).json(table);
// };
exports.create = async (req, res) => {
  const table = await Table.create(req.body);
  res.json(table);
};
// exports.update = (req, res) => {
//   const table = tables.find((t) => t.id == req.params.id);
//   if (!table) return res.status(404).json({ message: "Not found" });
//   table.name = req.body.name;
//   table.capacity = req.body.capacity;
//   res.json(table);
// };
// Update table capacity
// Update table capacity
// Update table capacity
exports.update = async (req, res) => {
  const table = await Table.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(table);
};

//static data
// exports.remove = (req, res) => {
//   tables = tables.filter((t) => t.id != req.params.id);
//   res.json({ message: "Deleted" });
// };

//Delete Data
exports.remove = async (req, res) => {
  await Table.findByIdAndDelete(req.params.id);
  res.json({ message: "Table deleted" });
};
exports.getbycapacity = async (req, res) => {
  const minCapacity = req.params.min;
  const tables = await Table.find({ capacity: { $gte: minCapacity } });
  res.json(tables);
};
exports.removebycapacity = async (req, res) => {
  const table = await Table.findById(req.params.id);
  if (!table) return res.status(404).json({ message: "Not found" });
  if (table.capacity > 6) {
    return res
      .status(400)
      .json({ message: "Cannot delete table with capacity greater than 6" });
  }
  await table.deleteOne();
  res.json({ message: "Table deleted" });
};
