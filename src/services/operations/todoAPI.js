import toast from "react-hot-toast";
import { setLoading, setTodos } from "../../slices/todoSlice";
import { useDispatch } from "react-redux";
import { apiConnector } from "../apiconnector";

const { todoendpoints } = require("../api");
const { CREATETODO_API, DELETETODO_API, GETALLTODOS_API, UPDATETODO_API } =
  todoendpoints;

const authHeader = (token) => ({ Authorization: `Bearer ${token}` });
export const createTodo = (data, token, todos) => {
  const dispatch = useDispatch();

  return async (dispatch) => {
    const toastId = toast.loading("Loading....");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "POST",
        CREATETODO_API,
        data,
        authHeader(token),
      );
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      toast.success("Todo Create Successfully");
      dispatch(setTodos(response.data.data));
    } catch (error) {
      console.log("Create Todo Error", error);
      console.log(error?.response?.data?.message || "New Todo Not Created!");
      toast.error("Could not add todo");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};

export const updateTodo = (todoId, updates, token, todos) => {
  const dispatch = useDispatch();
  return async (dispatch) => {
    const toastId = toast.loading("Loading");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "PUT",
        "UPDATETODO_API",
        { todoId, ...updates },
        authHeader(token),
      );
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      toast.success("Todo Update Successfully");
      dispatch(
        setTodos(todos.map((t) => (t._id === todoId ? response.data.data : t))),
      );
    } catch (error) {
      console.log("update Todo Error", error);
      console.log(error?.response?.data?.message || "Todo Not Updated");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};

export const getAllTodos = (token) => {
  const dispatch = useDispatch();
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "GET",
        GETALLTODOS_API,
        authHeader(token),
      );
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      toast.success("All Todos found successfully");
      dispatch(setTodos(response.data.data));
    } catch (error) {
      console.log("Get All Todos Error...", error);
      console.log(error?.response?.data?.message || "All Todos Not Found");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};

export const deleteTodo = (todoId, token, todos) => {
  const dispatch = useDispatch();
  return async (dispatch) => {
    const toastId = toast.loading("Loading");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector(
        "DELETE",
        DELETETODO_API,
        { todoId },
        authHeader(token),
      );
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      dispatch(setTodos(todos.filter((t) => t._id !== todoId)));
      toast.success("Todo Successfully Delete");
    } catch (error) {
      console.log("Delete Todo Error", error);
      console.log(error?.response?.data?.message || "Not Deleted Todo");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};
