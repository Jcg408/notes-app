import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import { useConfirmModal } from "./components/hooks/useConfirmModal";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null)
  const {confirm, ConfirmationModal} = useConfirmModal();
 
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/notes");
        const data = await response.json();
        setNotes(data);
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };
    fetchNotes();
  }, []);

  const deleteNote = async (id) => {
    const accepted = await confirm();
    if (!accepted) return;

    try {
      const response = await fetch(`http://localhost:3001/api/notes/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete note");
      }
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    } catch (error) {
      window.alert("Error deleting note");
      console.error(error);
    }
  };

const updateNote = (id) => {
  const selectedNote = notes.find((note) => note.id === id);
  if (!selectedNote) return;
  setEditNote(selectedNote);
};


  return (
    <div className="max-w-lg mx-auto mt-14 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold italic text-center"> Note This </h2>

      <NoteForm notes={notes} setNotes={setNotes} editNote={editNote} setEditNote={setEditNote}/>
      <NoteList notes={notes} deleteNote={deleteNote} updateNote={updateNote}/>
      {ConfirmationModal}
    </div>
  );
};

export default App;
