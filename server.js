import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { validateTrip } from './validate.js';
import helmet from 'helmet';   // sets security headers

const app = express();
const PORT = 3000;

app.use(helmet());   // add security headers to every response
app.use(express.static('public'));
app.use(express.json({ limit: '10kb' }));
// On Vercel express.static is ignored, so send "/" to the page Vercel serves
app.get('/', (req, res) => res.redirect('/index.html'));
app.set('trust proxy', 1);   // read the visitor's real address

// Allow each visitor 5 plan requests per minute
app.use('/api/plan', rateLimit({
  windowMs: 60 * 1000,   // one minute, in milliseconds
  limit: 5,
  message: { error: 'Too many requests. Please wait a minute.' }
}));
app.post('/api/plan', async (req, res) => {
  // NEW: these three lines replace the old if blocks
  const problem = validateTrip(req.body ?? {});
  if (problem) return res.status(400).json({ error: problem });
  const { destination, days, budget, interests = '' } = req.body;

      const prompt = `Plan a ${Number(days)}-day trip to ${destination}.
Total budget: €${Number(budget)}, including accommodation but not flights.
Interests: ${interests || 'general sightseeing'}.
Rules:
- Group places that are close together on the same day.
- Label all prices as estimates.
- If the budget is too low, say so.
- Use plain text with no Markdown, asterisks or tables.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: AbortSignal.timeout(30000),   // give up after 30,000 ms (30 seconds)
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        messages: [{ role: 'user', content: prompt }],
        reasoning_effort: 'low',
        max_completion_tokens: 3000
      })
    });

    if (!response.ok) {
      console.error('Groq error:', response.status, await response.text());
      return res.status(502).json({ error: 'The AI service failed. Try again shortly.' });
    }

    const data = await response.json();
     const text = data.choices[0].message.content;   // the AI's reply
    const plan = text.replace(/[*#]/g, '');         // remove every * and #
    res.json({ plan });                             // send the clean text
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// On my Mac, start the server. Vercel runs the app itself.
if (!process.env.VERCEL) {
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server at http://localhost:${PORT}`);
  });
}
export default app;   // hand the app to Vercel