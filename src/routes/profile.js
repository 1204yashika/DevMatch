const express = require('express');
const profileRouter = express.Router();
const userAuth = require("../middlewares/auth");

profileRouter.get("/profile", userAuth, async (req, res) => {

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

module.exports = profileRouter;