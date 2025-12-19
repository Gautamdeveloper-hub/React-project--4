import React from 'react'
import Style from "./TodoItem.module.css";
import { RiDeleteBack2Line } from "react-icons/ri";
const Todoitem = ({ todoName, todoDate, onDeleted }) => {
  return (
    <>
      <div className={`${Style.Container} container `}>
        <div className={`${Style.KgRow} row `}>
          <div className={`${Style.TodoName} col-6 `}>{todoName}</div>

          <div className={`${Style.TodoDate} col-4`}>{todoDate}</div>
          <div className="col-2">
            <button
              type="button"
              className={` ${Style.AgButton} btn btn-danger `}
              onClick={() => onDeleted(todoName)}
            >
              <RiDeleteBack2Line />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todoitem;
