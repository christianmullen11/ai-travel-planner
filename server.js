import express from 'express';   // load the Express library

const app = express();           // create the app
const PORT = 3000;               // the port it listens on

// Handle visits to the home page
app.get('/', (req, res) => {
  res.send('AI Travel Planner is running');
});

app.get('/about', (req, res) => {
  res.send('This app plans trips using AI');
});

// Start listening
app.listen(PORT, () => {
  console.log(`Server at http://localhost:${PORT}`);
});