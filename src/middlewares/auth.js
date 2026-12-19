
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async(req, res, next) => {
    try{
        const token = req.cookies.token;

        if(!token){
            throw new Error("Token not found");
        }

        const decodedObj = await jwt.verify(token, "secretKey");
        
        const { userId } = decodedObj;

        const user = await User.findById(userId);

        if(!user){
            throw new Error("User not found");
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

module.exports = userAuth;