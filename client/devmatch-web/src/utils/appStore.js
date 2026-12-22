import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer, { removeUser } from "./userSlice";
import feedReducer from "./FeedSlice";
import connectionReducer from "./connectionSlice";
import requestReducer from "./requestSlice";

const appReducer = combineReducers({
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestReducer,
});

// On logout (removeUser), throw away the whole state so every slice goes back
// to its initial value. Otherwise the next user who logs in would see the
// previous user's feed, connections and requests.
const rootReducer = (state, action) => {
    if (action.type === removeUser.type) {
        state = undefined;
    }
    return appReducer(state, action);
};

const appStore = configureStore({
    reducer: rootReducer,
});

export default appStore;
