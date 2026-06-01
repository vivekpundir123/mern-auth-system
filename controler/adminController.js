const article  = require('../models/Article')
const user = require('../models/UserModels')
const adminDashboard = async(req , res)=>{
    try {
        const totalArticle = await article.countDocuments()
        const totalUser = await user.countDocuments()
        const totalTeacher = await user.countDocuments({role:"teacher"})
        const totalStudents = await user.countDocuments({role:"student"})

        return res.status(200).json({
            message: "welcome to Admin Dashboard",
            state:{
                "total user": totalUser,
                "total Teacher": totalTeacher,
                "total Students" : totalStudents,
                "total Article" : totalArticle
            }
        })

        console.log(totalArticle)
        console.log(totalUser)
        console.log(totalTeacher)
        console.log(totalStudents)


    } catch (error) {
        res.send("server error")
    }
}


module.exports = adminDashboard