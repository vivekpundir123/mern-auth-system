const User = require("../models/UserModels");
const Article = require("../models/Article");

const StudentDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    const totalArticle = await Article.countDocuments();

    const latestArticle = await Article.find()
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: "Welcome Student Dashboard",
      user,
      totalArticle,
      latestArticle
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

module.exports = StudentDashboard;