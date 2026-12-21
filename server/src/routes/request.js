const express = require('express');
const requestRouter = express.Router();
const userAuth = require("../middlewares/auth");
const ConnectionRequest = require('../models/connectionRequest');
const User = require('../models/user');


requestRouter.post(
  "/request/send/:status/:toUserId", 
  userAuth, 
  async (req, res)=>{
    try {
        const fromUserId = req.user;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        const allowedStatus = ["ignored", "interested"]

        if(!allowedStatus.includes(status)){
            throw new Error("invalid status type");
        }

        const toUser = await User.findById(toUserId);

        if(!toUser){
            throw new Error("User not found");
        }

        //if there is existing connnection request
        const existingConnectionRequest = await ConnectionRequest.findOne({
            $or: [
                { fromUserId, toUserId },
                { fromUserId: toUserId, toUserId: fromUserId },
            ],
        });

        if(existingConnectionRequest){
            throw new Error("connection request already exist!");
        }

        const connection = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        })

        const data = await connection.save();

        res.status(200).json({
            message: "connected request send successfully!",
            data: data
        })

    }
    catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
})


requestRouter.post("/request/review/:status/:requestId", userAuth, async (req, res)=>{
    try{
        const loggedInUser = req.user;
        const status = req.params.status;
        const requestId = req.params.requestId;

        const allowedStatus = ["accepted", "rejected"];

        if(!allowedStatus.includes(status)){
            throw new Error("status is not allowed");
        }

        console.log("requestId "+ requestId);
        console.log("loggedInUser " + loggedInUser._id);

        const connectionRequest = await ConnectionRequest.findOne({
            _id: requestId,
            toUserId: loggedInUser._id,
            status: "interested"
        })

        console.log(connectionRequest);

        if(!connectionRequest){
            throw new Error("connection request not found");
        }

        connectionRequest.status = status;
        
        const data = await connectionRequest.save();

        res.status(200).json({
            message: "connection request accepted!",
            data: data
        })
    }
    catch(err){
        res.status(400).send("ERROR: "+ err.message);
    }
    
})


module.exports = requestRouter;