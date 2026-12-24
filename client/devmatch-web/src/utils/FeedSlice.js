import {createSlice} from "@reduxjs/toolkit";

const FeedSlice = createSlice({
    name: "feed",
    initialState: null,
    reducers: {
        addFeed: (state, action)=>{
            return action.payload;
        },
        removeFeed: (state, action)=>{
            const newFeed = state.filter(user => user._id !== action.payload);
            return newFeed;
        }
    }
})

export default FeedSlice.reducer;

export const {addFeed, removeFeed} = FeedSlice.actions;