const express = require("express");
const {registerUser , loginUser , getProfile} = require("../controler/userControlers")
const authMiddleware = require("../Middleware/authMiddleware");
const adminDashboard = require("../controler/adminController");
const roleMiddleware = require("../Middleware/roleMiddleware");
const TeacherDashboard = require("../controler/teacherControler");
const StudentDashboard = require("../controler/studentController");

const router = express.Router();

router.post("/register", registerUser)

router.post("/login", loginUser)

router.get("/profile", authMiddleware , getProfile)

router.get("/AdminDashboard",authMiddleware,roleMiddleware("admin"),adminDashboard)

router.get("/teacherDashhboad",authMiddleware,roleMiddleware("teacher" , "admin"),TeacherDashboard)

router.get("/studentDashboard",authMiddleware,roleMiddleware("student","admin"),StudentDashboard)

module.exports = router