import React from 'react';
import TodoItem from "./components/TodoItem";

// componente todoist que recebe a ista de tarefas para mostrar 

export default function TodoList({ todos, removeTaks }) {
    return(
        <ul style={style.list}>
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} removeTaks={removeTaks}/>
            ))}
        </ul>
    )
}


const style = {
    list: {
        listStyle: "none",
        padding: 0,
        marginTop: "20px",
    }
}