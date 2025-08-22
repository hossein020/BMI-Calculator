import './Todo.css';
function TodoApp({ todos, setTodos }) {
    const deleteHandler = (indexToDelete) => {
        const newTodos = todos.filter((_, index) => index !== indexToDelete);
        setTodos(newTodos);
    };

    const toggleDone = (indexToToggle) => {
        const newTodos = [...todos];
        newTodos[indexToToggle].done = !newTodos[indexToToggle].done;
        setTodos(newTodos);
    };

    return (
        <ul className="todo-list">
            {todos.map((item, index) => (
                <li key={index} className={item.done ? "done" : ""}>
                    <span onClick={() => toggleDone(index)}>{item.text}</span>
                    <button onClick={() => deleteHandler(index)}>❌</button>
                </li>
            ))}
        </ul>
    );
}

export default TodoApp;