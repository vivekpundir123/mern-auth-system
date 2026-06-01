const express = require("express");
const {articleData ,getAllarticle, getSingleaticle  , updateArticle, deleteArticle } = require("../controler/articleController");

const authMiddleware = require("../Middleware/authMiddleware");
const roleMiddleware = require("../Middleware/roleMiddleware");

const router = express.Router();

router.post("/createArticle",authMiddleware,roleMiddleware("teacher" ,"admin"),articleData)

router.get("/getAllarticle",getAllarticle)
router.get("/getSinglearticle/:id",getSingleaticle)
router.put("/updateArticle/:id", authMiddleware,roleMiddleware("teacher","admin"),updateArticle)
router.delete("/deleteArticle/:id", authMiddleware,roleMiddleware("admin"),deleteArticle)



module.exports = router;