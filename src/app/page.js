"use client"
import Image from "next/image";
import Task from "./component/task";
import PopUp from "./component/pop_up";
import { useState } from "react";

export default function Home() {
  const [popUp, setPopUp] = useState(false);
  function ShowPopUp(){
    setPopUp(true)
  };
  function ClosePopUp(){
    setPopUp(false)
  };

  const [taskInput, setTaskInput] = useState("")
  function GetInput(event){
    setTaskInput(event.target.value)

  };

  const [tasks, setTasks] = useState([]);
  function AddTask(){
    const newTask = {id: Date.now(), taskInput, done: false};
    setTasks([newTask, ...tasks]);
    setTaskInput("");
    setPopUp(false);
  };

  function DeleteTask(id){
    setTasks(tasks.filter(function(task){
      return(task.id !== id) 
    }))
  }

  


  return (
    <div className="bg-white h-screen">
      {popUp && <PopUp close={ClosePopUp} onChange={GetInput} add= {AddTask}/>}

      {/* header */}
      <div className="w-full bg-black p-4 shadow-2xl flex justify-between">
        <h1 className="font-bold  text-white text-3xl">TASK MANAGER</h1>
        <button className="border-4 px-4 text-red-500  rounded-xl p-2" onClick={ShowPopUp}>
          +
        </button>
      </div>

      {/* task section title */}
      <p className="font-bold text-center p-8 text-2xl">All Tasks</p>

      {/* scrollable section */}
      <div className="flex flex-col items-center h-[64%] py-8 overflow-auto gap-4">
        {/* task item container */}

        {tasks.map((task) => (
          <Task 
          taskContent={task.taskInput} 
          date={task.id} 
          done={task.done}
          key={task.id}
          delete={function (){DeleteTask(task.id)} } />
        )
      )}
        
      </div>
    </div>
  );
}
