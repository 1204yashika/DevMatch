const express = require('express');
const User = require('../models/user');
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const userAuth = require("../middlewares/auth");

authRouter.post("/signup", async (req, res) => {

	try{

		const { emailId, password, firstName, lastName } = new User(req.body);

		const hashPassword = await bcrypt.hash(password, 10);

        const user = new User({
            emailId,
            password: hashPassword,
            firstName,
            lastName
        });
		await user.save();
		res.status(201).json({ message: "User created successfully"});
	}
	catch(err){
		console.error("Error creating user:", err);
		res.status(500).json({ message: "Internal server error" });
	}

})

authRouter.post("/login", async (req, res) => {
	try {
        const { emailId, password } = req.body;
		const user = await User.findOne({ emailId });
		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		const isMatch = await user.validatePassword(password);
		if (!isMatch) {
			res.status(401).send({ message: "Invalid credentials" });
		}

		const token = await user.getJWTToken();
		console.log("Generated JWT token:", token);
		res.cookie("token", token, { httpOnly: true });

		res.status(200).json({ message: "Login successful", user });
	} catch (err) {
		console.error("Error during login:", err);
		res.status(500).json({ message: "Internal server error" });
	}
});


authRouter.post("/logout", userAuth, (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        res.clearCookie("token");
        res.status(200).json({ message: "Logout successful" });
    } catch (err) {
        console.error("Error during logout:", err);
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = authRouter;