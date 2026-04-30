import AddTaskForm from "./AddTaskForm.tsx";
import Task from "./Task.tsx";
import './App.css'
import { useState } from "react";

interface TaskType {
    text: string;
    id: number;
}

const App = () => {
const [tasks, setTasks] = useState<TaskType[]>([
    {id:1, text: 'buy milk'},
    {id:2, text: 'do homework'}

]);

const [inputValue, setInputValue] = useState('');

const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
};


  return (
      <>
          <AddTaskForm name={'To-do list'} />
          <Task />
      </>

  )
}

export default App
