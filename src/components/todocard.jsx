const TodoCard = ({ todo }) => {
    return (
        <div style={styles.card}>
            <h4>{todo.title}</h4>
            <p>Status: {todo.completed ? "Completed" : "Pending"}</p>
        </div>
    );
};

const styles = {
    card: {
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fafafa",
    },
};

export default TodoCard;