import { useEffect, useState } from "react"
import TodoItem from "./todoItem";
import './todoList.css'

function TodoList(props) {
    const [todos, setTodos] = useState([

    ]);
    const [newTodo, setNewTodo] = useState("");
    useEffect(() => {
        console.log('todoList component mount' , props.id);
        return () => {
            console.log('todoList component unMount', props.id );
        }
    },[])

    const addTodoHandler = () => {
        setTodos([...todos, { id: todos.length + 1, title: newTodo }])
    };
    const deleteTodo = (todoId) => {
        let newTodos = todos.filter(todo => todo.id !== todoId);
        setTodos(newTodos)
    }
    return (
        <>
            <div className='todoListContainer'>
                <h1 className="h1">TodoList</h1>
                <hr />
                <div className='addTodoContainer'>
                    <input
                        type="text"
                        onChange={(e) => setNewTodo(e.target.value)}
                    />
                    <button onClick={addTodoHandler}>Add Todo</button>
                </div>
                {todos.map(todo => (
                    <TodoItem key={todo.id} {...todo} onRemove={() => deleteTodo(todo.id)} />
                ))}
            </div>
        </>
    )
}
export default TodoList