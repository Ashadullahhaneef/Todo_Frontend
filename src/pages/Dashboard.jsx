import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  updateTodo,
  createTodo,
  deleteTodo,
  getAllTodos,
} from "../services/operations/todoAPI";

import { logout } from "../services/operations/authAPI";

const {
  register,
  handleSubmit,
  setValue,
  reset,
  formState: { errors },
} = useForm();

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const { todos, loading } = useSelector((state) => state.todo);
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getAllTodos(token));
  }, []);

  const onSubmit = (data) => {
    if (editingId) {
      dispatch(updateTodo(editingId, data, token, todos));
      setEditingId(null);
    } else {
      dispatch(createTodo(data, token, todos));
    }
    reset();
  };
  const handleEdit = (todo) => {
    setEditingId(todo._id);
    setValue("title", todo.title);
    setValue("description", todo.description);
  };
  const toggleComplete = (todo) => {
    dispatch(updateTodo(todo._id, { completed: !todo.completed }.token, todos));
  };
  const handleLogout = () => {
    dispatch(logout(navigate));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Hii, {user?.name}</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="title"></label>
          <input
            placeholder="Enter Todo Title"
            type="text"
            name="title"
            id="title"
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && <p className="error">{errors.title.message}</p>}
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="Enter Description Here"
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <p className="error">{errors.description.message}</p>
          )}
        </div>
        <button type="submit">{editingId ? "Update" : "Add"}</button>
      </form>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo._id} className={todo.completed ? "completed" : ""}>
              <div>
                <strong>{todo.title}</strong>
                {todo.description && <p>{todo.description}</p>}
              </div>
              <div onClick={() => toggleComplete(todo)}>
                <button onClick={() => handleEdit(todo)}>Edit</button>
                <button
                  onClick={() => dispatch(deleteTodo(todo_.id, token, todos))}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
