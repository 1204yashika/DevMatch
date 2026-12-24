import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
    name: "connections",
    initialState: null,
    reducers: {
        addConnections: (state, action)=>{
            return action.payload;
        },
        removeConnections: (state, action)=>{
            return null;
        }
    }
})

export default connectionSlice.reducer;
export const {addConnections, removeConnections} = connectionSlice.actions; 