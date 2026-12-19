const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://1204yashikaagrawal_db_user:LHgAj9dYogLk6sec@cluster0.c7p3xkk.mongodb.net/devTinder");
}

module.exports = connectDB;