import { Note } from "@/components/home/components/card";
import * as SQLite from "expo-sqlite";

class NoteRepository {
  private db: Promise<SQLite.SQLiteDatabase>;

  constructor() {
    this.db = SQLite.openDatabaseAsync("notes.db");
    this.createTable();
  }

  async createTable() {
    const db = await this.db;
    await db.runAsync(
      `CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, title TEXT, content TEXT, date TEXT, tag TEXT[])`,
    );
  }

  async insertNoteInTable(note: Note) {
    const db = await this.db;

    await db.runAsync(
      `INSERT INTO notes (id, title, content, date, tag) VALUES (?, ?, ?, ?, ?)`,
      [note.id, note.title, note.content, note.date, JSON.stringify(note.tag)],
    );
    return note.id;
  }
  async updateNoteInTable(note: Omit<Note, "id">, id: string) {
    const db = await this.db;
    await db.runAsync(
      `UPDATE notes SET title = ?, content = ?, date = ?, tag = ? WHERE id = ?`,
      [note.title, note.content, note.date, JSON.stringify(note.tag), id],
    );
    return note;
  }

  async deleteNoteInTable(id: string) {
    const db = await this.db;
    await db.runAsync(`DELETE FROM notes WHERE id = ?`, [id]);
    return id;
  }

  async getNoteInTable(id: string) {
    const db = await this.db;
    const note = await db.getFirstAsync(`SELECT * FROM notes WHERE id = ?`, [
      id,
    ]);
    return note;
  }

  async getAllNotesInTable() {
    const db = await this.db;
    const notes = await db.getAllAsync(`SELECT * FROM notes`);
    return notes;
  }
}

export default new NoteRepository();
