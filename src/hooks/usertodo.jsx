import { useState } from "react";

function UseTodo(){
    const [ todos,settodos]=useState([]);
    const [filter,setfilter]=useState('all');

    const addTodo= (text) => {
        settodos([...todos, { 
           id: Date.now(),
           text,
           done:false 
            }]);
    };
    const toggleTodo = (id)=>{
        settodos(todos.map(todo => 
            todo.id===id ? {...todo, done:!todo.done} :todo 

        ) );
    }
    const filtertodo=filter==='all'
        ? todos 
        : todos.filter(todo => filter === 'done' ? todo.done: !todo.done ); 
    return{
        addTodo,
        toggleTodo,
        todos: filtertodo,

    };
} export default UseTodo;