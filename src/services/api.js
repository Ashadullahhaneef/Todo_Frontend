const dotenv = require("dotenv")
dotenv.config();

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const authendpoints ={
  LOGIN_API = BASE_URL + "/api/v1/auth/login",
  SIGNUP_API = BASE_URL + "/api/v1/auth/signup"
}

export const todoendpoints = {
    CREATETODO_API = BASE_URL +"api/v1/todo/createTodo",
    UPDATETODO_API = BASE_URL + "api/v1/todo/updateTodo",
    DELETETODO_API = BASE_URL + "api/v1/todo/deleteTodo",
    GETALLTODOS_API = BASE_URL + "api/v1/todo/getAllTodos"
}