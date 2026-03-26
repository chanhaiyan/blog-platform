const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);

app.post("/test-register", (req, res) => {
  res.json({ message: "Route test OK" });
});

app.get("/", (req, res) => {
  res.send("Backend dang chay");
});

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Ket noi MongoDB thanh cong");
    app.listen(PORT, () => {
      console.log("Server dang chay o cong", PORT);
    });
  })
  .catch((error) => {
    console.log("Loi ket noi MongoDB:", error.message);
  });