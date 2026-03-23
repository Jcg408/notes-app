import Recipe from "./Recipe";
import type { JSX } from "react";
import type { RecipeProps, RecipeStateProps } from "../types";

type ListProps = {
  recipes: RecipeProps[];
  deleteRecipe: RecipeStateProps["deleteRecipe"];
  updateRecipe: RecipeStateProps["updateRecipe"];
};

const RecipeList = ({ recipes, deleteRecipe, updateRecipe }: ListProps):JSX.Element | null => {
  if (!recipes) return null;

  return (
    <div className="border border-blue-900 rounded-lg p-5">
      <h1 className="text-2xl text-black-600 mb-2"> Recipes </h1>
      {recipes?.map((recipe) => (
        <Recipe
          key={recipe.id}
          recipe={recipe}
          deleteRecipe={deleteRecipe}
          updateRecipe={updateRecipe}
        />
      ))}
    </div>
  );
};

export default RecipeList;
