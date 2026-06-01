const roleMiddleware = (...role)=>{
    return(req , res,next)=>{
        if(!role.includes(req.user.role)){
            return res.status(403).json({
                message:"Access DENIED"
            })
        }
        next();
    }
}

module.exports = roleMiddleware