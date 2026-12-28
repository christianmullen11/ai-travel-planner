import express from 'express';
import { rateLimit } from 'express-rate-limit';

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json({ limit: '10kb' }));

// Allow each visitor 5 plan requests per minute
app.use('/api/plan', rateLimit({
  windowMs: 60 * 1000,   // one minute, in milliseconds
  limit: 5,
  message: { error: 'Too many requests. Please wait a minute.' }
}));
app.post('/api/plan', async (req, res) => {
  const { destination, days, budget, interests = '' } = req.body ?? {};

  if (typeof destination !== 'string' || !destination.trim() || destination.length > 100) {
    return res.status(400).json({ error: 'Enter a destination.' });
  }
  if (!Number.isInteger(Number(days)) || days < 1 || days > 14) {
    return res.status(400).json({ error: 'Days must be 1 to 14.' });
  }
  if (!budget || !(Number(budget) >= 0)) {
    return res.status(400).json({ error: 'Enter a valid budget.' });
  }
  if (typeof interests !== 'string' || interests.length > 200) {
    return res.status(400).json({ error: 'Interests are too long.' });
  }

    const prompt = `Plan a ${Number(days)}-day trip to ${destination}.
Budget: €${Number(budget)}. Interests: ${interests || 'general sightseeing'}.
Give a short day-by-day plan in plain text. Do not use Markdown, asterisks or tables.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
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
    res.json({ plan: data.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server at http://localhost:${PORT}`);
});