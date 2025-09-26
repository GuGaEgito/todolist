import React from 'react';

// componente que mostra a tarefa para ser realizada
export default function TodoItem({ todo, removeTaks }) {
    return(
        <li style={styles.item}>
            {todo.date} --- {todo.hora} --- {todo.text}
            <button style={styles.button}onClick={()=>removeTaks(todo.id)}>Delete</button>
        </li>
    );

}
const styles = {
    item : {
        padding: "10px",
        borderBottom: "1px solid #ccc",
        listStyle: "none",
        borderRadius: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px"
    },
    button : {
        backgroundColor: "#ff0000",
        color: "#fff",
        border: "none",
    },
}
