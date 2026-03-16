
const Note = ({ note, deleteNote, updateNote }) => {
  return (
    <div className="mb-4">
      <h2>Title: {note.title}</h2>
      <p>Priority: {note.priority}</p>
      <p>Category: {note.category}</p>
      <p>Description: {note.description}</p>
      <div className="flex items-center justify-between">
        <button
          className="mt-4 mx-6 border border-blue-400 rounded-md px-2 hover:bg-blue-400"
          onClick={() => deleteNote(note.id)}
        >
          Remove Note
        </button>
        <button
          className="mt-4 mx-6 border border-blue-400 rounded-md px-2 hover:bg-blue-400"
          onClick={() => updateNote(note.id)}
        >
          Edit Note
        </button>
      </div>
    </div>
  );
};

export default Note;
