import { createSlice } from "@reduxjs/toolkit";
import { setLoading } from "./authSlice";

const initialState = {
  loading: false,
  todos: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    setLoading(state, value) {
      state.laoding = value.payload;
    },
    setTodos(state, value) {
      state.todos = value.payload;
    },
  },
});

export const { setLoading, setTodos } = todoSlice.actions;
export default todoSlice.reducer;
