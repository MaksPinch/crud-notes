import { useEffect, useState, type FormEvent } from "react";

const API = "http://localhost:7070/notes";

type Note = {
  id: number;
  content: string;
};

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  async function loadNotes() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Не удалось загрузить заметки");
      const data: Note[] = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка загрузки");
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    void loadNotes();
  }, []);


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = text.trim();
    if (!content) return;

    setError("");
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: 0, content }),
      });
      if (!response.ok) throw new Error("Не удалось добавить заметку");
      setText("");
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка добавления");
    }
  }


  async function handleDelete(id: number) {
    setError("");
    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Не удалось удалить заметку");
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка удаления");
    }
  }

  return (
    <main className="container">
      <header className="heading">
        <h1>Заметки</h1>
        <button type="button" onClick={() => void loadNotes()} disabled={loading}>
          ↻ Обновить
        </button>
      </header>

      {loading && <p>Загрузка...</p>}
      {error && <p className="error" role="alert">{error}</p>}

      <section className="notes">
        {notes.map((note) => (
          <article className="note" key={note.id}>
            <button
              type="button"
              className="delete"
              aria-label={`Удалить заметку ${note.id}`}
              onClick={() => void handleDelete(note.id)}
            >
              ×
            </button>
            <p>{note.content}</p>
          </article>
        ))}
        {!loading && notes.length === 0 && !error && <p>Заметок пока нет.</p>}
      </section>

      <form className="new-note" onSubmit={handleSubmit}>
        <label htmlFor="content">Новая заметка</label>
        <textarea
          id="content"
          rows={4}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Напишите заметку..."
          required
        />
        <button type="submit" disabled={!text.trim()}>Добавить</button>
      </form>
    </main>
  );
}
