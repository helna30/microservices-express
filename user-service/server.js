const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Dummy data
let users = [
];

// Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Get 1 user
app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Create user + VALIDATION
app.post('/users', (req, res) => {
  const { name, email, role } = req.body;

  // ===== BACKEND VALIDATION =====
  if (!name || !email || !role) {
    return res.status(400).json({
      status: "error",
      message: "Semua field wajib diisi"
    });
  }

  if (!email.includes("@")) {
    return res.status(400).json({
      status: "error",
      message: "Email tidak valid"
    });
  }

  const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id, name, email, role };
  users.push(newUser);

  res.status(201).json(newUser);
});

app.get('/', (req, res) => res.send('User service running...'));

app.listen(4000, () => console.log('User service running on 4000'));