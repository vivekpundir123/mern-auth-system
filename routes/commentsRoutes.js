const express = require("express")
const authMiddleware = require("../Middleware/authMiddleware")
const roleMiddleware = require("../Middleware/roleMiddleware")
const {CreateComments , getComment,deleteComment} = require("../controler/commentController")

const router = express.Router()

router.post("/createComment/:id",authMiddleware,CreateComments)
router.get("/getAllcomments",authMiddleware,getComment)
router.delete("/deleteComment/:id",authMiddleware,roleMiddleware,deleteComment)

module.exports = router