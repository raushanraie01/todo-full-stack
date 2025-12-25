import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";
const app = express();
app.use(cors());

app.use(express.json());
const todoData = [
  {
    id: "56f1d389-f4f3-40ec-8916-e41cf38063ca",
    title: "Wake up at morning",
  },
  {
    id: "e7911050-0e61-4a40-bf57-43619824cdd1",
    title: "Take your breakfast as soon as possible...",
  },
];

app.get("/todos", (req, res) => {
  res.json({
    status: true,
    length: todoData.length,
    message: "successfull",
    error: "",
    data: todoData,
  });
});

app.get("/todos/:id", (req, res) => {
  let id = req.params.id;
  if (!id) {
    return res.json({
      status: false,
      message: "",
      error: "id does not exist",
      data: null,
    });
  }
  //if id exist
  let todo = todoData.find((todo) => todo.id === id);
  if (!todo) {
    res.json({
      status: false,
      message: "",
      error: "No todo exist with this id",
      data: [],
    });
  }
  res.json({
    status: true,
    message: "Todo exist ",
    error: "",
    data: todo,
  });
});

app.post("/new-todo", (req, res) => {
  const title = req.body.title;
  console.log(title);
  if (!title) {
    return res.json({
      status: false,
      message: "",
      error: "Title must  be filled",
      data: null,
    });
  }
  //uniuqe id
  let id = uuidv4();
  todoData.push({
    id,
    title,
  });
  res.json({
    status: true,
    msg: "Successful",
    error: "",
    data: todoData,
  });
});

app.put("/update-todo/:id", (req, res) => {
  console.log(req.params);
  let id = req.params.id;
  let newTitle = req.body;
  let data = todoData.find((task) => task.id == id);
  if (!data) {
    return res.json({
      status: false,
      message: "",
      error: "Task doesn't exist",
      data: null,
    });
  }
  data.title = newTitle;
  res.json({
    status: true,
    message: "Update Task successfully",
    error: "",
    data: todoData,
  });
});

app.delete("/delete-todo/:id", (req, res) => {
  let { id } = req.params;
  let data = todoData.find((todo) => todo.id == id);
  if (!data) {
    return res.json({
      status: false,
      message: "",
      error: "No data using this id",
      data: null,
    });
  }
  //if data exist
  let index = todoData.indexOf(data);
  todoData.splice(index, 1);

  res.json({
    status: true,
    message: "successfully",
    error: "",
    data: todoData,
  });
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server is running on PORT :${PORT}...`);
});
