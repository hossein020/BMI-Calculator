import { createContext, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import TodoList from './TodoList'

function App(){
    return(
      <TodoList />
    )
}

export default App