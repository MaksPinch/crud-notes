// Сервер из задания Netology ra16-homeworks/lifecycle-http/crud/backend/server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json({ type(req) { return true; } }));
app.use((req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
});

const notes = [];
let nextId = 1;

app.get("/notes", (_req, res) => res.send(JSON.stringify(notes)));
app.post("/notes", (req, res) => {
  notes.push({ ...req.body, id: nextId++ });
  res.status(204).end();
});
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((note) => note.id === id);
  if (index !== -1) notes.splice(index, 1);
  res.status(204).end();
});

const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`The server is running on http://localhost:${port}`));
