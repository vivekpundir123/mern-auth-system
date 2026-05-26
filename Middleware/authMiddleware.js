const jwt = require("jsonwebtoken")

const verifyToken =  async(req , res , next)=>{
    try {
        //fetch token
         const token = req.headers.authorization;

         //token check
         if(!token){
                return res.status(401).json({
                success: false,
                message: "Token Missing"
            });
         }
         //verfy token
         const decode = jwt.verify(token , process.env.JWT_SECRET)

         req.user = decode

         next()
        
    } catch (error) {

        return res.status(401).json({
        success: false,
        message: "Invalid Token"
    });
        
    }

}

module.exports = verifyToken