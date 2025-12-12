import { useEffect, useState } from "react";
import axios from "axios";

export default function FetchAxios() {
  const [todos, setTodos] = useState([]);

  useEffect (()=>{
    axios.get("https://jsonplaceholder.typicode.com/todos")
      .then(response => {
        setTodos(response.data);
      })
      .catch(error => {
        console.error("Error fetching data:", error);
      });
  }, []);
  return(
    <>
    <h2>Todos (Axios)</h2>
      {todos.slice(0, 10).map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}

    </>
  )
}