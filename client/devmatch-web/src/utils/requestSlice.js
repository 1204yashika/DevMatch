import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({
    name: "requests",
    initialState: null,
    reducers: {
        addRequests: (state, action)=>{
            return action.payload;
        },
        removeRequest: (state, action)=>{
            // action.payload is the request _id that was accepted/rejected
            return state.filter(request => request._id !== action.payload);
        }
    }
})

export const {addRequests, removeRequest} = requestSlice.actions;
export default requestSlice.reducer;