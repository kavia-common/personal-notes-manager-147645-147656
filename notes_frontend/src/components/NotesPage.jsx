import React, { useEffect, useState, useMemo } from "react";
import { useNotesStore } from "../store/notes";
import NoteEditor from "./NoteEditor";
import styles from "../notes.module.css";

// PUBLIC_INTERFACE
/**
 * Main notes view with search/filter and CRUD UI.
 */
export default function NotesPage() {
  const {
    notes,
    fetchNotes,
    search,
    setSearch,
    filterCategory,
    setActiveNoteId,
    activeNoteId,
    loading,
  } = useNotesStore();

  useEffect(() => {
    fetchNotes();
  }, []);

  const [creating, setCreating] = useState(false);

  // Filtered + searched notes
  const filteredNotes = useMemo(() => {
    let arr = notes;
    if (filterCategory) {
      arr = arr.filter((n) => n.category === filterCategory);
    }
    if (search) {
      arr = arr.filter(
        (n) =>
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.content.toLowerCase().includes(search.toLowerCase())
      );
    }
    return arr;
  }, [notes, search, filterCategory]);

  return (
    <div className={styles.notesPage}>
      <div className={styles.notesHeader}>
        <button
          className={styles.addBtn}
          onClick={() => {
            setActiveNoteId(null);
            setCreating(true);
          }}
        >
          + New Note
        </button>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          spellCheck={false}
        />
      </div>
      <div className={styles.notesContent}>
        <aside className={styles.notesListPanel}>
          <ul className={styles.notesList}>
            {filteredNotes.map((note) => (
              <li
                className={
                  note.id === activeNoteId
                    ? styles.activeNoteItem
                    : styles.noteItem
                }
                key={note.id}
                onClick={() => {
                  setActiveNoteId(note.id);
                  setCreating(false);
                }}
              >
                <div className={styles.noteTitle}>{note.title}</div>
                <div className={styles.noteUpdatedDate}>
                  {new Date(note.updated_at).toLocaleString()}
                </div>
              </li>
            ))}
            {filteredNotes.length === 0 && (
              <li className={styles.emptyList}>No notes found.</li>
            )}
          </ul>
        </aside>
        <section className={styles.editorPanel}>
          {creating ? (
            <NoteEditor mode="create" onCancel={() => setCreating(false)} />
          ) : activeNoteId ? (
            <NoteEditor
              noteId={activeNoteId}
              mode="edit"
              onBack={() => setActiveNoteId(null)}
            />
          ) : (
            <div className={styles.emptyState}>
              <span>Select a note or create a new one.</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
