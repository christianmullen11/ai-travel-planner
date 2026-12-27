import express from 'express';   // load the Express library

const app = express();           // create the app
const PORT = 3000;           // the port it listens on
app.use(express.static('public'));       // serve the files in "public"

app.use(express.json({ limit: '10kb' }));   // read JSON, reject large requests

app.post('/api/plan', (req, res) => {
  const { destination, days, budget } = req.body ?? {};

  // Never trust the browser: check again on the server
  if (typeof destination !== 'string' || !destination.trim() || destination.length > 100) {
    return res.status(400).json({ error: 'Enter a destination.' });
  }
  if (!Number.isInteger(Number(days)) || days < 1 || days > 14) {
    return res.status(400).json({ error: 'Days must be 1 to 14.' });
  }
  if (!budget || !(Number(budget) >= 0)) {
    return res.status(400).json({ error: 'Enter a valid budget.' });
  }

  res.json({ plan: `Planning ${days} days in ${destination} with €${budget}.` });
});

// Start listening
app.listen(PORT, () => {
  console.log(`Server at http://localhost:${PORT}`);
});