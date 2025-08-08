import { createContext, useEffect, useRef, useState } from 'react'
import TodoList from './todoList'
import './App.css'

function App() {
    useEffect(() => {
        console.log('app component mount');

    }, [])
    return (
        <>
            <TodoList />
        </>
    )
}
export default App