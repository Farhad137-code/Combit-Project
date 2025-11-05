const express = require("express");
const router = express.Router();
const Group = require("../models/Group");

// Create group
router.post("/", async (req, res) => {
  try {
    const newGroup = new Group(req.body);
    await newGroup.save();
    res.status(201).json({ message: "Group created successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all groups
router.get("/", async (req, res) => {
  try {
    const groups = await Group.find();
    res.json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
