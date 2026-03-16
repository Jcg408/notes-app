import { useEffect, useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextAreaInput from "./inputs/TextAreaInput";

const initialData = {
  title: "",
  priority: "Medium",
  category: "Work",
  description: "",
};

const NoteForm = ({ setNotes, editNote, setEditNote }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ ...initialData });

  const handleFormData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!editNote) return;

    setFormData({
      title: editNote.title,
      priority: editNote.priority,
      category: editNote.category,
      description: editNote.description,
    });
    setIsVisible(true)
  },[editNote]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.title || !formData.description) return;

  const isEditing = Boolean(editNote);
  const url = isEditing
    ? `http://localhost:3001/api/notes/${editNote.id}`
    : "http://localhost:3001/api/notes";
  const method = isEditing ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error(
        isEditing ? "Failed to update note" : "Failed to create note"
      );
    }

    const savedNote = await response.json();

    if (isEditing) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === savedNote.id ? savedNote : note
        )
      );
      setEditNote(null);
    } else {
      setNotes((prevNotes) => [savedNote, ...prevNotes]);
    }

    setFormData({ ...initialData });
    setIsVisible(false);
  } catch (error) {
    window.alert(isEditing ? "Error updating note" : "Error creating note");
    console.error(error);
  }
};

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };
  const priorityOptions = ["High", "Medium", "Low"];
  const categoryOptions = ["Work", "Personal", "Idea"];

  return (
    <div className="container">
      <button
        onClick={handleToggle}
        className="mb-6 p-1 bg-blue-400 text-white rounded hover:bg-blue-500"
      >
        {isVisible ? "Hide Form" : "Add Notes"}
      </button>
      {isVisible && (
        <form className="mb-6" onSubmit={handleSubmit}>
          <TextInput
            label="Title"
            value={formData.title}
            name="title"
            onChange={handleFormData}
            required
          />
          <SelectInput
            label="Priority"
            value={formData.priority}
            name="priority"
            onChange={handleFormData}
            options={priorityOptions}
          />
          <SelectInput
            label="Category"
            value={formData.category}
            name="category"
            onChange={handleFormData}
            options={categoryOptions}
          />
          <TextAreaInput
            label="Description"
            value={formData.description}
            name="description"
            onChange={handleFormData}
            required
          />

          <button className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500">
            Save Note
          </button>
        </form>
      )}
    </div>
  );
};
export default NoteForm;
