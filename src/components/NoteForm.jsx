import { useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextAreaInput from "./inputs/TextAreaInput";

 const initialData = {
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  };

const NoteForm = ({ setNotes }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({...initialData});

  const handleFormData = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    try {
      const response = await fetch("http://localhost:3001/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to create note");
      }
      const newNote = await response.json();

      setNotes((notes) => [newNote, ...notes]);
      setFormData({...initialData});
    } catch (error) {
      window.alert("Error creating note");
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
        className="mb-6 border border-blue-400 rounded-md px-2 hover:bg-blue-400"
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
            Add Note
          </button>
        </form>
      )}
    </div>
  );
};
export default NoteForm;
