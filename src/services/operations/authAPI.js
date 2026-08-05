import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setToken } from "../../slices/authSlice";
import { apiConnector } from "../apiconnector";
import { authendpoints } from "../api";
import { setUser } from "../../slices/profileSlice";
import { setTodos } from "../../slices/todoSlice";

const { SIGNUP_API, LOGIN_API } = authendpoints;

export const signup = (data, navigate) => {

  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const response = await apiConnector("POST", SIGNUP_API, data);
      console.log("signup api response....", response);
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      toast.success("Signup Successful");
      navigate("/login");
    } catch (error) {
      console.log("signup api error", error);
      toast.error(error.response?.data?.message || "Signup Failed");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};

export const login = (data, navigate) => {

  return async (dispatch) => {
    // console.log("try block se phle print");
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      // console.log("try block ke andar");
      const response = await apiConnector("POST", LOGIN_API, data);
      console.log("login_api response", response);
      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      dispatch(setUser(response.data.user));
      dispatch(setToken(response.data.token));
      localStorage.setItem("token", JSON.stringify(response.data.token));
      localStorage.setItem("user", JSON.stringify(response.data.user));
      toast.success("Login Successful");
      navigate("/");
    } catch (error) {
      console.log("Login_API has some error", error);
      toast.error(error.response?.data?.message || "Login Failed");
    }
    dispatch(setLoading(false));
    toast.dismiss(toastId);
  };
};

export const logout = (navigate) => {
  return async (dispatch) => {
    dispatch(setToken(null));
    dispatch(setUser(null));
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged Out Succuessfully");
    navigate("/login");
  };
};
