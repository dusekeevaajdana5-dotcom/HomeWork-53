import React from 'react';

interface Props {
    text: string;
    deleteText: () => void;
}

const Task = ({ text, deleteText }: Props) => {
    return (
        <ul className="to-do-list">
            <li className="to-item">
                {text}
                <button onClick={deleteText}>Delete</button>
            </li>
        </ul>
    );
};

export default Task;