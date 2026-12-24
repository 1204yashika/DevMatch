const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    emailId: {
        type: String,
        lowercase: true,
        required: true,
        unique: true,
        trim: true,
        validate(value) {
            if(!validator.isEmail(value)){
                throw new Error("email is not valid");
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if(!validator.isStrongPassword(value)){
                throw new Error("Enter a strong password");
            }
        }
    },
    age: {
        type: Number,
        min: 18
    },
    gender: {
        type: String,
        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error("Gender data is not valid");
            }
        }
    },
    photoUrl: {
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/6997/6997662.png?utm_source=chatgpt.com",
        validate(value){
            if(!validator.isURL(value)){
                throw new Error("Not a valid URL");
            }
        }
    },
    about: {
        type: String,
        default: "This is a default about of a user"
    },
    skills: {
        type: [String]
    }
},
{
    timestamps: true,
}
)

userSchema.methods.getJWTToken = async function() {
    return await jwt.sign({userId: this._id}, "secretKey");
}

userSchema.methods.validatePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}
const User = mongoose.model("User", userSchema);

module.exports = User;