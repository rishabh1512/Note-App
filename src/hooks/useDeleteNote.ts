import { useEffect, useState } from "react";
import NotesService from "@/services/notes";

const useDeleteNote = (id: string) => {
  const [deleted, setDeleted] = useState<boolean>(false);
  useEffect(() => {
    const deleteNote = async () => {
      await NotesService.deleteNote(id);
      setDeleted(true);
    };
    deleteNote();
  }, [id]);
  return deleted;
};

export default useDeleteNote;
