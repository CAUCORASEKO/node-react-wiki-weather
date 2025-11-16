const express = require("express");
const cors = require("cors");
const app = express();
const taskRoutes = require("./backend/routes/taskRoutes");

app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(3001, () => {
  console.log("Servidor backend ejecutándose en http://localhost:3001");
});