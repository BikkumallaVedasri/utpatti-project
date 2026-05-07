const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/utpatti');

const User = require('./userModel');
const Task = require('./taskModel');

// USERS
app.post('/users', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// TASKS
app.post('/tasks', async (req, res) => {
  const task = new Task(req.body);
  task.history.push({ status: task.status, changedAt: new Date() });
  await task.save();
  res.json(task);
});

app.get('/tasks', async (req, res) => {
  const tasks = await Task.find().populate('assignedTo');
  res.json(tasks);
});

// UPDATE (edit + status)
app.put('/tasks/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (req.body.title) task.title = req.body.title;
  if (req.body.description) task.description = req.body.description;

  if (req.body.status) {
    task.status = req.body.status;
    task.history.push({ status: req.body.status, changedAt: new Date() });
  }

  await task.save();
  res.json(task);
});

// DELETE
app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));