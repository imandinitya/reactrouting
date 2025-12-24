import {NavLink} from "react-router-dom";
const Navbar = () => {
    return (
        <nav style = {styles.nav}>
            <NavLink to = "/home" style = {styles.link}>Home</NavLink>
            <NavLink to = "/about" style = {styles.link}>About</NavLink>
            <NavLink to = "/todos" style = {styles.link}>Todos</NavLink>
        </nav>
    );
};

const styles = {
    nav: {
        padding: "15px",
        backgroundColor: "#f0f0f0",
        gap: "20px",
        display: "flex",
    },
    link:{
        textDecoration: "none",
        color: "black",
        fontWeight: "bold",
    },
};

export default Navbar;
    

