const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

const TaskSchema = new mongoose.Schema({
  title: String,
  status: { type: String, default: 'Pending' },
  role: String // Admin/Member
});
const Task = mongoose.model('Task', TaskSchema);

app.get('/', (req, res) => res.send("API is Live!"));
app.get('/tasks', async (req, res) => res.json(await Task.find()));
app.post('/tasks', async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.json(newTask);
});

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running`);
});