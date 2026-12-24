const express = require("express");
const userAuth = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const userRouter = express.Router();

userRouter.get("/user/requests/received", userAuth, async (req, res)=>{
    try{
        const loggedInUser = req.user;
        const connectionRequest = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status: "interested"
        }).populate("fromUserId", "firstName lastName photoUrl age gender about skills");

        res.status(200).json({
            message: "data is fetched!",
            data: connectionRequest
        });
    }
    catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
})

userRouter.get("/user/connections", userAuth, async (req, res)=>{
    try{
        const loggedInUser = req.user;
        const USER_SAFE_DATA = "firstName lastName photoUrl age gender about skills";

        const connectionRequest = await ConnectionRequest.find({
            $or: [
                {fromUserId: loggedInUser._id},
                {toUserId: loggedInUser._id}
            ],
            status: "accepted"
        })
        .populate("fromUserId", USER_SAFE_DATA)
        .populate("toUserId", USER_SAFE_DATA)

        const data = connectionRequest.map((row)=>{
            if(row.fromUserId._id.toString() === loggedInUser._id.toString()){
                return row.toUserId;
            }
            return row.fromUserId;
        })

        res.status(200).json({
            message: "data is fetched",
            data: data
        })
    }
    catch(err){
        res.status(400).send("ERROR: "+err.message);
    }
})

userRouter.get("/feed", userAuth, async (req, res)=>{
    try{
        const loggedInUser = req.user;
        const USER_SAFE_DATA = "firstName lastName photoUrl age gender about skills";

        // pagination: /feed?page=1&limit=10
        const page = parseInt(req.query.page) || 1;
        const limit = Math.min((parseInt(req.query.limit) || 10), 50);
        const skip = (page - 1) * limit;

        console.log(limit);

        // every request the logged-in user has sent or received (any status)
        const connectionRequests = await ConnectionRequest.find({
            $or: [
                { fromUserId: loggedInUser._id },
                { toUserId: loggedInUser._id }
            ]
        }).select("fromUserId toUserId");

        // hide the logged-in user and everyone they already have a request with
        const hideUsersFromFeed = new Set([loggedInUser._id.toString()]);
        connectionRequests.forEach((request) => {
            hideUsersFromFeed.add(request.fromUserId.toString());
            hideUsersFromFeed.add(request.toUserId.toString());
        });

        const users = await User.find({
            _id: { $nin: [...hideUsersFromFeed] }
        })
            .select(USER_SAFE_DATA)
            .sort({ _id: 1 })
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            message: "feed fetched",
            data: users
        });
    }
    catch(err){
        res.status(400).json({
            message: "ERROR: "+ err.message
        })
    }
})

module.exports = userRouter;