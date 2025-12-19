import AddTodo from "./components/AddTodo";
import TodoTitle from "./components/todoTitle";
import TodoItems from "./components/todoItems";
import { useState } from "react";
import WelcomeMessages from "./components/WelcomeMessages";
const App = () => {


 const [todoItems,setTodoItems] = useState([]);

 const handleNewItems=(itemName,itemDuedate)=>{
  setTodoItems((currValue) =>[
    ...currValue,
    { name:itemName, dueDate:itemDuedate}
]);
 };

 const handleDelete = (todoItemsName) => {
 const newTodoItems = todoItems.filter((item) => item.name !== todoItemsName);
 setTodoItems(newTodoItems);
 };

  return (
    <center className="todo-container">
      <TodoTitle />
      <AddTodo onNewItem={handleNewItems} />
      {todoItems.length === 0 && <WelcomeMessages />}
      <TodoItems todoItems={todoItems} onDeleted={handleDelete} />
    </center>
  );
};

export default App;
