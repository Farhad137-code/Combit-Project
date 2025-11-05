const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  groupName: String,
  courseName: String,
  courseCode: String,
  description: String,
  capacity: Number,
  schedule: String,
  location: String,
  type: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Group", groupSchema);
