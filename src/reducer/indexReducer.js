import { combineReducers } from "@reduxjs/toolkit";

import authReducer from "../slices/authSlice";
import profileReducer from "../slices/profileSlice";
import todoReducer from "../slices/todoSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  profile: profileReducer,
  todo: todoReducer,
});

export default rootReducer;
