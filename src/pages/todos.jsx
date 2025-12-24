import { useEffect, useState } from "react";
import TodoCard from "../components/todocard.jsx";
const Todos = () => {
    const [todos, setTodos] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then(res => res.json())
            .then(data => setTodos(data.slice(0, 10))) // Limiting to first 10 todos for brevity;
    }, []);
    return (
        <div style = {styles.grid}>
            {todos.map(todo => (
                <TodoCard key={todo.id} todo={todo} />
            ))}
        </div>
    );
};
const styles = {
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
    },
};

export default Todos;