import React, {useState}  from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

//componente princiapl da aplicacao
export default function App() {
  const [todos, setTodos] = useState([]); // estado que guarda a lista de tarefas
  const [newTaks, setNewTaks] = useState({date: "", hora: "", text: ""}); // estado que guarda a nova tarefa
  const addTaks = () => {
    if(newTaks.trim() === "") return; // se a nova tarefa estiver vazia, nao faz nada
    const newTodo = {
      id: Date.now(), // id unico para cada tarefa
      date: newTaks.date,
      hora: newTaks.hora,
      text: newTaks.text
    };
    setTodos([...todos, newTodo]); // adiciona a nova tarefa na lista de tarefas
    setNewTaks({date: "", hora: "", text: ""}); // limpa o estado da nova tarefa  
  }
}