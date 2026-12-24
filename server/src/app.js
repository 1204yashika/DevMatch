const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const cookieParser = require("cookie-parser");
const cors = require("cors");


app.use(cors({
	origin: "http://localhost:5173",
	credentials: true,
}));
app.use(cookieParser());
app.use(express.json());

const authRouter = require("./routes/auth");
const requestRouter = require("./routes/request");
const profileRouter = require("./routes/profile");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", requestRouter);
app.use("/", profileRouter);
app.use("/", userRouter);


connectDB()
.then(() => {
	console.log("Database connected successfully");
	app.listen(3001, ()=>{
		console.log("listning on port 3001")
	})
})
.catch((err) => {
	console.error("Error connecting to database:", err);
});

