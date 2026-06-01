const User = require("../models/UserModels");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


// Register Controller
const registerUser = async (req, res) => {

    try {

        const { name, email, password,role } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
        return res.status(400).json({
        success: false,
        message: "User Already Exists"
    });
}

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            password: hashedPassword,
            role
        })

        await user.save();

        res.status(201).json({
            success: true,
            message: "Register Successful"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};


// Login Controller
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        const fetchPass = user.password;
        const isMatched = await bcrypt.compare(password , fetchPass)
        if (isMatched) {

        const token =  jwt.sign(
            {id: user._id,
                role:user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

            
            return res.status(200).json({
                success: true,
                message: "Login Successful",
                token
            });
        }

        else {

            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};


//protected route
const getProfile = async(req , res)=>{
    const userData = await User.findById(req.user.id).select("-password");

    res.status(200).json({
        success: true,
        message:"welcome users...........",
        user: userData
    })
}


module.exports = {
    registerUser,
    loginUser,
    getProfile
};