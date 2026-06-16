const User = require("../models/usermodels");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, roll, email } = req.body;
    const existing = await User.findOne({ roll });
    if (existing) {
      return res.status(400).json({ message: "user already exists" });
    }
    const newUser = await User.create({
      name,
      roll,
      email,
    });
    res.status(201).json({ message: "user created", user: newUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const { roll } = req.params;
    const user = await User.findOne({ roll });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { roll } = req.params;
    const user = await User.findOne({ roll });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    await User.deleteOne({ roll });
    res.status(200).json({ message: "user deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { roll } = req.params;
    const updates = req.body;
    const updatedUser = await User.findOneAndUpdate({ roll }, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json({ message: "user updated", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllUsers, createUser, getUser, deleteUser, updateUser };
