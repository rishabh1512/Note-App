import * as Crypto from "expo-crypto";
import NoteRepository from "@/repo/note";

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  tag: string[];
}

class NotesService {
  async getNotes() {
    const notes = (await NoteRepository.getAllNotesInTable()) as Note[];
    return notes.map((note: Note) => {
      return {
        ...note,
        tag: JSON.parse(note.tag as unknown as string),
      };
    });
  }

  async getNote(id: string) {
    const notes = (await NoteRepository.getNoteInTable(id)) as Note;
    return {
      ...notes,
      tag: JSON.parse(notes.tag as unknown as string),
    };
  }
  async insertNote(note: Omit<Note, "id" | "date">) {
    const id = Crypto.randomUUID();
    const date = new Date().toISOString();
    const noteWithIdAndDate = { ...note, id, date };
    const notes = await NoteRepository.insertNoteInTable(noteWithIdAndDate);
    return notes;
  }
  async updateNote(note: Omit<Note, "date" | "id">, id: string) {
    const date = new Date().toISOString();
    const noteWithUpdatedDate = { ...note, date };
    const notes = await NoteRepository.updateNoteInTable(
      noteWithUpdatedDate,
      id,
    );
    return notes;
  }
  async deleteNote(id: string) {
    const notes = await NoteRepository.deleteNoteInTable(id);
    return notes;
  }
}

export default new NotesService();
export type { Note };
