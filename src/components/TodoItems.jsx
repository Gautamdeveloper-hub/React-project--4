
import Todoitem from "./Todoitem";
const TodoItems = ({ todoItems, onDeleted }) => {
  return (
    <>
      <div className="items-container">
        {todoItems.map((item) => (
          <Todoitem
          key={item.name}
            todoDate={item.dueDate}
            todoName={item.name}
            onDeleted={onDeleted}
          />
        ))}
      </div>
    </>
  );
};

export default TodoItems;
