import { useState, useEffect } from "react";
import api from "../api.js";

function Form() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  async function fetchTodos() {
    try {
      console.log("fetchTodo calling ...");
      let todos = await api.get("/todos");
      setTodos(todos.data.data);
    } catch (error) {
      alert("Failed to calling apis call");
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function sendData(data) {
    try {
      const res = await api.post("/new-todo", data);
      setTitle("");
      fetchTodos();
      return res.data;
    } catch (error) {
      alert("Something eror while sending Data to server...");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    //validation
    let userInpt = formData.get("title");
    if (!userInpt) {
      alert("Please fill the title");
      return;
    }
    //Api calling
    const data = await sendData({ title });
    console.log(data);
  }

  async function updateClick(e) {
    console.log("clicked...", e.target);
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter Title of TODO"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          style={{
            height: "40px",
            width: "500px",
            margin: "4px",
            padding: "5px",
            fontFamily: "cursive",
            fontSize: "20px",
          }}
        />
        <button
          type="submit"
          style={{
            height: "40px",
            width: "300px",
            margin: "4px",
            padding: "4px",
          }}
        >
          Submit
        </button>
      </form>

      {/* UI Rendering */}
      <ul style={{ listStyle: "none" }}>
        {todos.map((todo, ind) => (
          <div
            key={todo.id}
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignContent: "center",
            }}
          >
            <li
              contentEditable
              onClick={(e) => console.log(e.target)}
              style={{
                height: "40%",
                backgroundColor: "gray",
                margin: "20px",
                width: "300px",
                fontFamily: "cursive",
              }}
            >
              {ind + 1 + "."} {todo.title}
            </li>
            <button onClick={(e) => updateClick(e)}>edit</button>
          </div>
        ))}
      </ul>
    </div>
  );
}

export default Form;
