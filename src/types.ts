import {Dispatch, SetStateAction} from 'react';

export type RecipeFormData = Omit<RecipeProps, "id">;


export type RecipeProps= {
    id?: string;
    name: string;
    level: string;
    category: string;
    ingredients: string;
    instructions: string;
    note: string;
}

export type RecipeStateProps = {
  setRecipes: Dispatch<SetStateAction<RecipeProps[]>>;
  editRecipe: RecipeProps | null;
  setEditRecipe: Dispatch<SetStateAction<RecipeProps | null >>;
  deleteRecipe: (id: NonNullable<RecipeProps["id"]>) => Promise<void>;
  updateRecipe: (id: NonNullable<RecipeProps["id"]>) => void
}

export type InputFieldProps = {
  label: string;
  name: string;
  value: string;
  required: boolean;
  onChange: () => void;
  options: string[];
}


