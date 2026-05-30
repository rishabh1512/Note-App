import NotesService from "@/services/notes";
import { Note } from "@/components/home/components/card";
import { useEffect, useState } from "react";

const useGetNote = (id: string) => {
  const [note, setNote] = useState<Note | null>(null);
  useEffect(() => {
    const fetchNote = async () => {
      const note = await NotesService.getNote(id);
      setNote(note as Note);
    };
    fetchNote();
  }, [id]);
  return note;
};

export default useGetNote;
