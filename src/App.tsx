import { useEffect, useState } from "react";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import { useConfirmModal } from "./components/hooks/useConfirmModal";
import type { RecipeProps } from "./types";


const App = () => {
  const [recipes, setRecipes] = useState<RecipeProps[]>([]);
  const [editRecipe, setEditRecipe] = useState<RecipeProps | null >(null)
  const {confirm, ConfirmationModal} = useConfirmModal();
 
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/recipes");
        const data = await response.json();
        setRecipes(data);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };
    fetchRecipes();
  }, []);

  const deleteRecipe = async (id: NonNullable<RecipeProps["id"]>) => {
    const accepted = await confirm();
    if (!accepted) return;

    try {
      const response = await fetch(`http://localhost:3001/api/recipes/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete recipe");
      }
      setRecipes((prevrecipes) => prevrecipes.filter((recipe) => recipe.id !== id));
    } catch (error) {
      window.alert("Error deleting recipe");
      console.error(error);
    }
  };

const updateRecipe = (id: NonNullable<RecipeProps["id"]>) => {
  const selectedRecipe = recipes.find((recipe) => recipe.id === id);
  if (!selectedRecipe) return;
  setEditRecipe(selectedRecipe);
};


  return (
    <div className="max-w-lg mx-auto mt-14 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold italic text-center"> Recipe Collection </h2>

      <RecipeForm setRecipes={setRecipes} editRecipe={editRecipe} setEditRecipe={setEditRecipe}/>
      <RecipeList recipes={recipes} deleteRecipe={deleteRecipe} updateRecipe={updateRecipe}/>
      {ConfirmationModal}
    </div>
  );
};

export default App;
