import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");
    const [userName, setUserName] = useState("");
    const [todos, setTodos] = useState([]);
    const [showTodos, setShowTodos] = useState(true);

    const navigate = useNavigate();

    // Fetch all todos from backend
const fetchTodos = async () => {
  try {
    const res = await axios.get("http://localhost:8001/todo/getAll", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });

    console.log("Full response:", res.data);

    // Adjust based on actual response field
    setTodos(res.data.todos || res.data.data || res.data.allTodos || []);
  } catch (error) {
    console.error("Failed to fetch todos:", error);
    setTodos([]);
  }
};


    // Submit new todo
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !description) {
            setMessage("Please provide a title and description.");
            return;
        }

        const todoData = {
            title,
            description,
        };

        try {
            const res = await axios.post(
                "http://localhost:8001/todo/addTodo",
                todoData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                    },
                }
            );

            setMessage(res.data.message || "Todo created successfully!");
            setTitle("");
            setDescription("");
            setShowForm(false);

            await fetchTodos();
            setShowTodos(true); // Show todos list after adding a new todo
        } catch (error) {
            console.error("Failed to create todo:", error);
            setMessage(error.response?.data?.message || "Failed to create todo.");
        }
    };

    // Delete a todo
    const handleDeleteTodo = async (todoId) => {
        try {
            await axios.delete(`http://localhost:8001/todo/delete/${todoId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
            });
            await fetchTodos();
        } catch (error) {
            console.error("Failed to delete todo:", error);
        }
    };

    // On component mount
    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        const storedUser = localStorage.getItem("userName");

        if (!token) {
            navigate("/login");
        } else if (storedUser) {
            setUserName(storedUser);
        }

        fetchTodos();
    }, [navigate]);

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <h1 className="text-2xl font-bold text-center mb-6">Welcome {userName}</h1>

            {/* Buttons to create or show todos */}
            <div className="text-center mb-6 space-x-4">
                <button
                    onClick={() => {
                        setShowForm(true);
                        setShowTodos(false);
                        setMessage("");
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Create Todo
                </button>

                <button
                    onClick={async () => {
                        setShowTodos(false);
                        setShowForm(false);
                        setMessage("");
                        await fetchTodos();
                        setShowTodos(true);
                        console.log("Current todos state:", todos);

                    }}
                    className="bg-green-600 text-black px-4 py-2 rounded hover:bg-green-700"
                >
                    Show My Todos
                </button>
            </div>

            {/* Form to create todo */}
            {showForm && (
                <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
                    <h2 className="text-xl font-bold mb-4">Create Todo</h2>

                    {message && <p className="mb-4 text-sm text-red-500">{message}</p>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block font-medium">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="block font-medium">Description</label>
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                className="w-full border rounded px-3 py-2"
                            />
                        </div>

                        <div className="flex justify-between">
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Submit Todo
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="bg-gray-400 text-black px-4 py-2 rounded hover:bg-gray-500"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Todo list */}
            {showTodos && (
                <div className="mt-6 max-w-md mx-auto p-6 bg-white rounded shadow">
                    <h3 className="font-semibold text-lg mb-2">Your Todos</h3>

                    {todos.length > 0 ? (
                        <ul className="space-y-3">
                            {todos.map((todo) => (
                                <li
                                    key={todo._id}
                                    className="border p-3 rounded bg-gray-100"
                                >
                                    <p className="font-medium">{todo.title}</p>
                                    <p className="text-sm text-gray-700">{todo.description}</p>
                                    <button
                                        onClick={() => handleDeleteTodo(todo._id)}
                                        className="mt-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No todos available.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
