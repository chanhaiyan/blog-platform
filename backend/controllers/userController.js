const User = require("../models/User");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Khong tim thay user"
      });
    }

    res.status(200).json({
      message: "Lay thong tin user thanh cong",
      user: user
    });
  } catch (error) {
    res.status(500).json({
      message: "Loi server",
      error: error.message
    });
  }
};

module.exports = {
  getProfile
};