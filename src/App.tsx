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
        { id: 1, text: 'Buy milk' },
        { id: 2, text: 'Do homework' }
    ]);

    const [inputValue, setInputValue] = useState('');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };

    const addTask = () => {
        if (!inputValue.trim()) return;

        const newTask: TaskType = {
            id: Date.now(),
            text: inputValue
        };

        setTasks(prev => [...prev, newTask]);
        setInputValue('');
    };

    const deleteTask = (id: number) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    return (
        <>
            <AddTaskForm
                name="Todo-list"
                value={inputValue}
                onChange={handleChange}
                onAddTask={addTask}
            />

            {tasks.map(task => (
                <Task
                    key={task.id}
                    text={task.text}
                    onDelete={() => deleteTask(task.id)}
                />
            ))}
        </>
    );
};

export default App
