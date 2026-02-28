const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/chat', (req, res) => {
  res.json({ reply: '（現在OpenClawと接続中...）' });
});

app.listen(PORT, () => {
  console.log(`\n  Aki Chat running at http://localhost:${PORT}\n`);
});
