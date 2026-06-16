const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  createUser,
  getUser,
  deleteUser,
  updateUser,
} = require("../Controllers/usercontroller");

router.post("/users", createUser);
router.get("/users", getAllUsers);
router.get("/users/:roll", getUser);
router.delete("/users/:roll", deleteUser);
router.put("/users/:roll", updateUser);

module.exports = router;
