import { useEffect, useState } from "react";
import NotesService from "@/services/notes";
import { Note } from "@/components/home/components/card";

function useGetNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const fetchNotes = async () => {
    const notes = await NotesService.getNotes();
    setNotes(notes);
  };
  useEffect(() => {
    fetchNotes();
  }, []);
  return [notes, fetchNotes] as const;
}

export default useGetNotes;
