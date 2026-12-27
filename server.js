import express from 'express';   // load the Express library

const app = express();           // create the app
const PORT = 3000;           // the port it listens on
app.use(express.static('public'));       // serve the files in "public"

// Start listening
app.listen(PORT, () => {
  console.log(`Server at http://localhost:${PORT}`);
});