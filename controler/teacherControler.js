const User = require("../models/UserModels");
const Article = require("../models/Article");

const TeacherDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    const totalArticles = await Article.countDocuments({
      author: req.user.id
    });

    const latestArticles = await Article.find({
      author: req.user.id
    })
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: "Welcome Teacher Dashboard",
      user,
      totalArticles,
      latestArticles
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

module.exports = TeacherDashboard;