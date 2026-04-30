import React from 'react';

interface Props {
    text: string;
    onDelete: () => void;
}

const Task = ({ text, onDelete }: Props) => {
    return (
        <ul className="to-do-list">
            <li className="to-item">
                {text}
                <button onClick={onDelete}>Delete</button>
            </li>
        </ul>
    );
};

export default Task;