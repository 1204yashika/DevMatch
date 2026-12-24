const express = require('express');
const profileRouter = express.Router();
const userAuth = require("../middlewares/auth");
const {validateProfileEditData} = require("../utils/validator")

profileRouter.get("/profile/view", userAuth, async (req, res) => {

	try{

		const user = req.user;
		if(!user){
			return res.status(404).json({ message: "User not found" });
		}
		res.status(200).json(user);
	}
	catch(err){
		console.error("Error fetching profile:", err);
		res.status(500).json({ message: "Internal server error" });
	}
})

profileRouter.patch("/profile/edit", userAuth, async (req, res)=>{
    try {
        if(!validateProfileEditData(req.body)){
            throw new Error("You are not allowed of edit these fields");
        }

        const user = req.user;
        
        Object.keys(req.body).forEach(key=> user[key] = req.body[key]);

        await user.save();

        res.send(user);
    }
    catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
})

module.exports = profileRouter;