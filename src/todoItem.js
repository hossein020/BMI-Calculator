import { useEffect } from 'react';
import './todoItem.css'
function TodoItem(props){
    useEffect(()=>{
            console.log('todoItem component mount');
        },[])
    
    return(
        <>
        <div className='todoitemContainer'>
            <p>{props.title}</p>
            <button onClick={props.onRemove}>delete todo</button>
        </div>
        </>
    )
}
export default TodoItem