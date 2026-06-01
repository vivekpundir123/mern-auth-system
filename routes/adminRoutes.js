const express = require("express")
const router = express.Router()
const roleMiddleware = require("../Middleware/roleMiddleware")
const authMiddleware = require("../Middleware/authMiddleware")
const adminController = require("../controler/adminController")

router.get("/AdminDashboard",authMiddleware, roleMiddleware("admin"),adminController)






module.exports = router