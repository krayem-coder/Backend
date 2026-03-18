const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
      validate: {
        validator: function (v) {
          return /^[\+]?[0-9]{10,15}$/.test(v);
        },
        message: "Invalid phone number format",
      },
  },
  password: {
    type: String,
    required: true,
    minlength:[6,"Password must be at least 6 characters long"], // Assurez-vous que le mot de passe a au moins 6 caractères
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
},{ timestamps: true });


module.exports = mongoose.model("User", userSchema);
