import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../slices/authSlice";
import { apiConnector } from "../apiconnector";
import { authendpoints } from "../api";
import { setUser } from "../../slices/profileSlice";

const { SIGNUP_API, LOGIN_API } = authendpoints;

export const signup = (data, navigate) => {
  const dispatch = useDispatch();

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
