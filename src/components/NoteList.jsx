import Note from './Note'

const NoteList = ({ notes, deleteNote }) => {
  if (!notes) return null;

  return (
    <div className="border border-blue-900 rounded-lg p-5">
      <h1 className="text-2xl text-black-600 mb-2"> Notes </h1>
      {notes.map((note) => (
        <Note key={note.id} note={note} deleteNote={deleteNote}/>
      ))}
    </div>
  );
};

export default NoteList;
