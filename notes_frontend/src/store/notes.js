/**
 * Zustand store for notes CRUD and filtering operations.
 */
import { create } from "zustand";

 // PUBLIC_INTERFACE
export const useNotesStore = create((set) => ({
  notes: [],
  activeNoteId: null,
  categories: [],
  tags: [],
  search: "",
  filterCategory: null,
  loading: false,
  token: null,

  /**
   * Fetch notes from API.
   * For the demo: returns dummy data after a short delay.
   */
  async fetchNotes() {
    set({ loading: true });
    // Backend: Replace with real fetch to API
    // Linter-safe demo: remove setTimeout altogether; for backend, replace with await fetch(...)
    // await new Promise((resolve) => setTimeout(resolve, 350));

    set({
      notes: [
        {
          id: "1",
          title: "Welcome to Notes!",
          content: "This is your first note. Edit, tag, or delete it.",
          category: "General",
          tags: ["welcome"],
          updated_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        },
      ],
      categories: ["General", "Work", "Ideas", "Personal"],
      tags: ["welcome", "work", "idea", "personal"],
      loading: false,
    });
  },

  /**
   * Add a new note (optimistic update).
   */
  async addNote(noteData) {
    const newNote = {
      ...noteData,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    set((state) => ({ notes: [newNote, ...state.notes], activeNoteId: newNote.id }));
    // TODO: Send to backend
    return newNote;
  },

  /**
   * Update an existing note.
   */
  async updateNote(id, updatedData) {
    set((state) => ({
      notes: state.notes.map((n) =>
        n.id === id ? { ...n, ...updatedData, updated_at: new Date().toISOString() } : n
      ),
    }));
    // TODO: Update in backend
  },

  /**
   * Delete a note.
   */
  async deleteNote(id) {
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
      activeNoteId: state.activeNoteId === id ? null : state.activeNoteId,
    }));
    // TODO: Delete in backend
  },

  /**
   * Set the current search query.
   */
  setSearch(query) {
    set({ search: query });
  },

  /**
   * Set current filter category.
   */
  setFilterCategory(category) {
    set({ filterCategory: category });
  },

  /**
   * Set the ID of the note to edit/view.
   */
  setActiveNoteId(id) {
    set({ activeNoteId: id });
  },
}));
