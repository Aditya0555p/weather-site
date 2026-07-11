import { useState } from 'react';

const Input = ({ addTodo }) => {
    const [text, setText] = useState('');

    return (
        <div>
            <input type = "text" value={text} onChange = {(e) =>{
                setText(e.target.value)
            }}/>
            <button onClick={() =>{
                addTodo(text);
                setText('');
            }}> Add</button>
        </div>
    )
};

export default Input;
