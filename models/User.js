const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['client', 'freelancer', 'admin'], required: true },
  avatar:   { type: String },
  fullName: { type: String },
  bio: { type: String },
  skills: [{ type: String }],
  location: { type: String },
  phone: { type: String },
  isVerified: { type: Boolean, default: false },
  profileImage: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema); 