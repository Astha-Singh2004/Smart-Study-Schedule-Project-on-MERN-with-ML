const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

adminSchema.methods.matchPassword = function (enteredPassword) {
  return enteredPassword === this.password;
};

module.exports = mongoose.model('Admin', adminSchema);
