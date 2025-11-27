const express = require("express");
const app = express();

app.use(express.json());

// In-memory todos array
let todos = [
    { id: 1, task: "Learn Node", done: false }
];

// 1. GET /todos → List all tasks
app.get("/todos", (req, res) => {
    return res.json(todos);
});

// 2. POST /todos → Add a new task
app.post("/todos", (req, res) => {
    const { task } = req.body;
    const newTodo = {
        id: todos.length + 1,
        task,
        done: false
    };
    todos.push(newTodo);
    return res.json(newTodo);
});

// 3. PATCH /todos/:id → Update done=true
app.patch("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.json({ message: "Task not found" });
    }

    todo.done = true;

    return res.json({
        message: "Task updated",
        todo
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
