import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ToDoInput from "./components/toDoInput";
import ToDoList from "./components/toDoList";

function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    setList([...list, input]);
    setInput("");
  };

  const deleteTask = (delIndex) => {
    setList(
      list.filter((item, index) => {
        return index !== delIndex;
      })
    );
  };

  const updateTask = (index, newValue) => {
    const newList = [...list];
    newList[index] = newValue;
    setList(newList);
  };

  return (
    <div>
      <ToDoInput setInput={setInput} addTask={addTask} input={input} />
      <ToDoList list={list} deleteTask={deleteTask} updateTask={updateTask} />
    </div>
  );
}

export default App;
