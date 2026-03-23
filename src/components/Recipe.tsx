import type {JSX} from "react";
import type { RecipeProps, RecipeStateProps } from "../types";

type RecipeCardProps = {
  recipe: RecipeProps
  deleteRecipe: RecipeStateProps["deleteRecipe"];
  updateRecipe: RecipeStateProps["updateRecipe"];
}


const Recipe = ({ recipe, deleteRecipe, updateRecipe }: RecipeCardProps):JSX.Element | null => {
  if (!recipe.id) return null;

  const id = recipe.id;

  return (
    <>
      <div className="mb-4">
        <h2>Name: {recipe.name}</h2>
        <p>Level: {recipe.level}</p>
        <p>Category: {recipe.category}</p>
        <div>
          <p className="font-semibold">Ingredients:</p>
          <ul className="list-disc list-inside">
            {recipe.ingredients.split("\n").filter(line => line.trim()).map((item, i) => (
              <li key={i}>{item.trim()}</li>
            ))}
          </ul>
          <p className="font-semibold">Instructions:</p>
          <ol className="list-decimal list-inside">
            {recipe.instructions.split("\n").filter(line => line.trim()).map((step, i) => (
              <li key={i}>{step.trim()}</li>
            ))}
          </ol>
        </div>

        <div className="flex items-center justify-between">
          <button
            className="mt-4 mx-6 border border-blue-400 rounded-md px-2 hover:bg-blue-400"
            onClick={() => deleteRecipe(id)}
          >
            Remove Recipe
          </button>
          <button
            className="mt-4 mx-6 border border-blue-400 rounded-md px-2 hover:bg-blue-400"
            onClick={() => updateRecipe(id)}
          >
            Edit Recipe
          </button>
        </div>
      </div>
    </>
  );
};

export default Recipe;
