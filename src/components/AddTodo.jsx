import React, { useState, useRef } from 'react'
import { IoBagAdd } from "react-icons/io5";
import style from "./AddTodo.module.css";

const AddTodo = ({ onNewItem }) => {
 

   //   const [todoname ,setTodoName]=useState();
   //   const[dueDate,setDueDate]=useState();
  //   const handleNameChange=(e)=>{
  //      setTodoName(e.target.value);
  //   }
  // const  handleDateChange=(e)=>{
  //  setDueDate(e.target.value);

  // }
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleButtonClicked =(e)=>{
    e.preventDefault(); // page reload handle garxa or rokxa
    const todoname = todoNameElement.current.value;
    const dueDate =dueDateElement.current.value;
    todoNameElement.current.value="";
    dueDateElement.current.value="";
     onNewItem(todoname,dueDate);
  }


  return (
    <>
      <div className="container text-center">
        <form
          onSubmit={handleButtonClicked}
          action="/"
          className={` ${style.KgRow} row`}
          style={{ width: "60%", margin: "10px auto" }}
        >
          <div className="col-6">
            <input
              className={style.todo}
              type="text"
              placeholder="Enter Todo here"
              ref={ todoNameElement}
            />
          </div>

          <div className="col-4">
            <input   ref={ dueDateElement} type="date" />
          </div>

          <div className="col-2">
            <button type="submit" className="btn btn-success kg-button">
              <IoBagAdd />
            </button>
          </div>
          
        </form>
      </div>
    </>
  );
};

export default AddTodo;
