const express = require('express');

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 8088;

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/', (_req, res) => {
  res.send('Node.js service is running');
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${port}`);
});
