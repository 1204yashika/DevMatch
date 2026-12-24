const express = require('express');
const User = require('../models/user');
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const userAuth = require("../middlewares/auth");
const validator = require("validator");

authRouter.post("/signup", async (req, res) => {

	try{

		const { emailId, password, firstName, lastName } = req.body;

		if(!firstName || !emailId || !password){
			return res.status(400).json({ message: "First name, email and password are required" });
		}

		// check the plain password here: the schema validator only ever sees the hash
		if(!validator.isStrongPassword(password)){
			return res.status(400).json({ message: "Password is too weak: use at least 8 characters with an uppercase letter, a lowercase letter, a number and a symbol" });
		}

		const existingUser = await User.findOne({ emailId: emailId.toLowerCase().trim() });
		if(existingUser){
			return res.status(400).json({ message: "An account with this email already exists" });
		}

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
		// mongoose validation errors (e.g. invalid email) are the client's fault, not a server crash
		if(err.name === "ValidationError"){
			return res.status(400).json({ message: Object.values(err.errors)[0].message });
		}
		res.status(500).json({ message: "Internal server error" });
	}

})

authRouter.post("/login", async (req, res) => {
	try {
        const { emailId, password } = req.body;
		const user = await User.findOne({ emailId });
		if (!user) {
			return res.status(404).json("User not found");
		}

		const isMatch = await user.validatePassword(password);
		if (!isMatch) {
			return res.status(401).send("Invalid credentials");
		}

		const token = await user.getJWTToken();
		console.log("Generated JWT token:", token);
		res.cookie("token", token, { httpOnly: true });

		res.status(200).json({ message: "Login successful", user });
	} catch (err) {
		console.error("Error during login:", err);
		res.status(500).send("Internal server error");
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