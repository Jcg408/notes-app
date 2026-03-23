import { useEffect, useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextAreaInput from "./inputs/TextAreaInput";
import type {JSX, SubmitEventHandler, ChangeEventHandler} from 'react';
import type { RecipeProps, RecipeStateProps, RecipeFormData } from "../types";

const initialData:RecipeFormData = {
  name: "",
  level: "Medium",
  category: "Vegetable",
  ingredients: "",
  instructions: "",
  note: "",
};

type FormProps = {
  setRecipes: RecipeStateProps["setRecipes"];
  editRecipe: RecipeProps | null;
  setEditRecipe: RecipeStateProps["setEditRecipe"];
}

const RecipeForm = ({setRecipes, editRecipe, setEditRecipe }:FormProps):JSX.Element | null => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [formData, setFormData] = useState<RecipeFormData>({ ...initialData });

  const handleFormData:ChangeEventHandler<HTMLFormElement> = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!editRecipe) return;

    setFormData({
      name: editRecipe.name,
      level: editRecipe.level,
      category: editRecipe.category,
      ingredients: editRecipe.ingredients,
      instructions: editRecipe.instructions,
      note: editRecipe.note
    });
    setIsVisible(true)
  },[editRecipe]);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.ingredients) return;

  const isEditing = Boolean(editRecipe);
  const url = isEditing
    ? `http://localhost:3001/api/Recipes/${editRecipe?.id}`
    : "http://localhost:3001/api/Recipes";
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
        isEditing ? "Failed to update recipe" : "Failed to create recipe"
      );
    }

    const savedRecipe = await response.json();

    if (isEditing) {
      setRecipes((prevRecipes) =>
        prevRecipes.map((recipe) =>
          recipe.id === savedRecipe.id ? savedRecipe : recipe
        )
      );
      setEditRecipe(null);
    } else {
      setRecipes((prevRecipes) => [savedRecipe, ...prevRecipes]);
    }

    setFormData({ ...initialData });
    setIsVisible(false);
  } catch (error) {
    window.alert(isEditing ? "Error updating recipe" : "Error creating recipe");
    console.error(error);
  }
};

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };
  const levelOptions = ["Difficult", "Medium", "Easy"];
  const categoryOptions = ["Vegetable", "Roast", "Grill", "Seafood", "Sauce", "Pastries", "Breads/Rolls", "Misc"];

  return (
    <div className="container">
      <button
        onClick={handleToggle}
        className="mb-6 p-1 bg-blue-400 text-white rounded hover:bg-blue-500"
      >
        {isVisible ? "Hide Form" : "Add Recipes"}
      </button>
      {isVisible && (
        <form className="mb-6" onSubmit={handleSubmit}>
          <TextInput
            label="name"
            value={formData.name}
            name="name"
            onChange={handleFormData}
            required
          />
          <SelectInput
            label="level"
            value={formData.level}
            name="level"
            onChange={handleFormData}
            options={levelOptions}
          />
          <SelectInput
            label="Category"
            value={formData.category}
            name="category"
            onChange={handleFormData}
            options={categoryOptions}
          />
          <TextAreaInput
            label="ingredients"
            value={formData.ingredients}
            name="ingredients"
            onChange={handleFormData}
            required
          />
            <TextAreaInput
            label="instructions"
            value={formData.instructions}
            name="instructions"
            onChange={handleFormData}
            required
          />
            <TextAreaInput
            label="Note"
            value={formData.note}
            name="note"
            onChange={handleFormData}
          />

          <button className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500">
            Save Recipe
          </button>
        </form>
      )}
    </div>
  );
};
export default RecipeForm;
