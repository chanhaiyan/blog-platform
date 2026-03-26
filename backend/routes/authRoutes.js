const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.get("/hello", (req, res) => {
  res.json({ message: "auth route OK" });
});

router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;