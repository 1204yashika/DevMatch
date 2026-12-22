import {createSlice} from "@reduxjs/toolkit";

const FeedSlice = createSlice({
    name: "feed",
    initialState: null,
    reducers: {
        addFeed: (state, action)=>{
            return action.payload;
        },
        removeFeed: (state, action)=>{
            return null;
        }
    }
})

export default FeedSlice.reducer;

export const {addFeed} = FeedSlice.actions;