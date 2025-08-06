const express = require('express');
const mongoose = require('mongoose');
const Task = require('./models/Task');
const path = require('path');

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/todoApp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('✅ MongoDB Connected'));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
  const tasks = await Task.find().sort({ dueDate: 1 });
  res.render('index', { tasks });
});

app.post('/add', async (req, res) => {
  const { title, description, category, dueDate, priority } = req.body;
  await Task.create({ title, description, category, dueDate, priority });
  res.redirect('/');
});

app.post('/complete/:id', async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, { isCompleted: true });
  res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
