const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Simple in-memory notes store (resets on server restart)
let notes = [
  { id: 1, text: 'Japan Villasの新規物件の内見を来週確認する', createdAt: new Date().toISOString() },
  { id: 2, text: 'アシモト: Q1のYouTube案件スケジュール整理', createdAt: new Date().toISOString() },
];
let nextId = 3;

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) return res.status(400).json({ error: 'Text required' });
  const note = { id: nextId++, text: text.trim(), createdAt: new Date().toISOString() };
  notes.unshift(note);
  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  notes = notes.filter(n => n.id !== id);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`\n  Aki Dashboard running at http://localhost:${PORT}\n`);
});
