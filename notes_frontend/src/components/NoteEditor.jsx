import React, { useState, useEffect } from "react";
import { useNotesStore } from "../store/notes";
import styles from "../notes.module.css";

/**
 * Simple utility for extracting unique values from note list.
 */
function extractUnique(arr, prop) {
  return [...new Set(arr.map((n) => n[prop]))].filter(Boolean);
}

// PUBLIC_INTERFACE
/**
 * Editor for creating/editing/deleting a note.
 */
export default function NoteEditor({ noteId, mode = "edit", onCancel, onBack }) {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    categories,
    fetchNotes,
    setActiveNoteId,
  } = useNotesStore();

  useEffect(() => {
    if (!notes.length) fetchNotes();
  }, []);

  const editing = mode === "edit";
  const note =
    editing && noteId ? notes.find((n) => n.id === noteId) : null;

  const [title, setTitle] = useState(editing && note ? note.title : "");
  const [category, setCategory] = useState(
    editing && note ? note.category : categories[0] || ""
  );
  const [content, setContent] = useState(editing && note ? note.content : "");
  const [tags, setTags] = useState(editing && note ? note.tags.join(", ") : "");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editing && note) {
      setTitle(note.title);
      setCategory(note.category);
      setContent(note.content);
      setTags(note.tags.join(", "));
    }
  }, [noteId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!title.trim() || !content.trim()) {
      return setError("Title and content are required.");
    }
    if (editing) {
      await updateNote(noteId, {
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        category,
      });
    } else {
      await addNote({
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        category,
      });
      setTitle("");
      setCategory(categories[0] || "");
      setContent("");
      setTags("");
    }
    if (onCancel) onCancel();
    if (onBack) onBack();
  }

  async function handleDelete() {
    if (window.confirm("Are you sure you want to delete this note?")) {
      await deleteNote(noteId);
      setActiveNoteId(null);
      if (onBack) onBack();
    }
  }

  return (
    <form className={styles.editorForm} onSubmit={handleSubmit}>
      <label>
        Title
        <input
          className={styles.input}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={120}
        />
      </label>
      <label>
        Category
        <select
          className={styles.input}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>
      <label>
        Tags (comma separated)
        <input
          className={styles.input}
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="tag1, tag2"
        />
      </label>
      <label>
        Content
        <textarea
          className={styles.textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          required
        />
      </label>
      {error && <div className={styles.error}>{error}</div>}
      <div className={styles.editorActions}>
        <button className={styles.saveBtn} type="submit">
          {editing ? "Save" : "Create"}
        </button>
        {editing && (
          <button
            className={styles.deleteBtn}
            type="button"
            onClick={handleDelete}
          >
            Delete
          </button>
        )}
        {(onCancel || onBack) && (
          <button
            className={styles.cancelBtn}
            type="button"
            onClick={onCancel || onBack}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
