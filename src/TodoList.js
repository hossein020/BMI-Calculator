import { useState } from "react";
import TodoApp from "./TodoApp";
import "./Todo.css";

function TodoList() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);

    const AddClickHandler = () => {
        if (todo.trim() === "") return;
        setTodos([...todos, { text: todo, done: false }]);
        setTodo("");
    };

    return (
        <div className="todo-container">
            <h1 className="title">My Todo App ✅</h1>
            <div className="input-box">
                <input
                    type="text"
                    placeholder="Enter a task"
                    value={todo}
                    onChange={(e) => setTodo(e.target.value)}
                />
                <button onClick={AddClickHandler}>Add</button>
            </div>

            <TodoApp todos={todos} setTodos={setTodos} />
        </div>
    );
}

export default TodoList;