function Todolist({todos,ontoggle}){
    return(
   <div> 
   <ul>
     { todos.map(todo => (
        <li>
            <input type="checkbox" checked={todo.done} onChange={() => ontoggle(todo.id)} />
            <span>
                {todo.text}
            </span>
        </li>
     ))}
   </ul>
   </div>
    );

} export default Todolist;