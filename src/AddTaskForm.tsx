import React, { type ChangeEventHandler, type MouseEventHandler } from 'react';

interface Props {
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
    onAddTask: () => void;
    name: string;
}

const AddTaskForm = ({ value, onChange, onAddTask, name }: Props) => {
    return (
        <div className="add-task-form">
            <h1>{name}</h1>
            <input type="text" value={value} onChange={onChange} />
            <button onClick={onAddTask}>Add</button>
        </div>
    );
};

export default AddTaskForm;