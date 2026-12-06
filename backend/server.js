// server.js (продолжение)
const express = require('express');
const app = express();
app.use(express.json());

// Эндпоинт для загрузки сохранения
app.post('/api/save', async (req, res) => {
  const { saveData, saveName } = req.body;
  const result = await uploadSaveFile(JSON.stringify(saveData), saveName);
  res.json({ success: !!result, path: result?.path_display });
});

// Эндпоинт для получения списка сохранений
app.get('/api/saves', async (req, res) => {
  const files = await listSaveFiles();
  res.json(files);
});