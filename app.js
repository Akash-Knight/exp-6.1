const express = require('express');
const app = express();
const port = 5000;

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Authentication middleware
app.use((req, res, next) => {
  const token = req.query.token;
  if (token === '1234') {
    next();
  } else {
    res.status(401).send('Unauthorized: Token missing or invalid');
  }
});

// Route
app.get('/', (req, res) => {
  res.send('Welcome to Middleware Demo!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
