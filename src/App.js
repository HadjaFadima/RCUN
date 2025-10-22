import logo from "./logo.svg";
import "./App.css";
import UseTodo from "./hooks/usertodo";
import TodoForm from "./components/todoform";
import Todolist from "./components/todolist";


function App() {
const { addTodo,toggleTodo, todos}=UseTodo();

  return (
    <div className="">
     <TodoForm onadd={addTodo} /> 
     <Todolist todos={todos} ontoggle={toggleTodo} /> 
    </div>
  );
}

export default App;
