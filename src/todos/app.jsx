import { useState } from 'react';
import Input from './input';
import List from './list';

const App = () => {
    const [todos, setTodos] = useState([]);

    const addTodo = (todoText) => {
        if (todoText.trim() === '') {
            return;
        }

        setTodos([...todos, todoText]);
    };

    return (
        <div>
            
            <Input addTodo={addTodo}></Input>
            <List todos={todos}></List>
        </div>
    );
};

export default App;
