const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    emailId: {
        type: String
    },
    password: {
        type: String
    },
    age: {
        type: Number
    },
    gender: {
        type: String
    }
})

userSchema.methods.getJWTToken = async function() {
    return await jwt.sign({userId: this._id}, "secretKey");
}

userSchema.methods.validatePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}
const User = mongoose.model("user", userSchema);

module.exports = User;