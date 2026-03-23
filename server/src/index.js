import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});
app.get("/api/recipes", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, created_at, updated_at, name, level, category, ingredients, instructions, note FROM recipes ORDER BY created_at DESC",
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

app.post("/api/recipes", async (req, res) => {
  try {
    const { name, level, category, ingredients, instructions, note } = req.body || {};

    if (!name || !ingredients) {
      return res
        .status(400)
        .json({ error: "name and ingredients are required" });
    }

    const result = await pool.query(
      `INSERT INTO recipes (name, level, category, ingredients, instructions, note)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, level, category, ingredients, instructions, note, created_at, updated_at`,
      [name, level, category, ingredients, instructions, note],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating recipe:", error);
    res.status(500).json({ error: "Failed to create recipe" });
  }
});

app.delete("/api/recipes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM recipes
       WHERE id = $1
       RETURNING id`,
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    return res.status(204).send(); // or res.json({ message: "Deleted" })
  } catch (error) {
    console.error("Error deleting recipe:", error);
    return res.status(500).json({ error: "Failed to delete recipe" });
  }
});

app.put("/api/recipes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, level, category, ingredients, instructions, note } = req.body || {};

    if (!name || !ingredients) {
      return res
        .status(400)
        .json({ error: "name and ingredients are required" });
    }

    const result = await pool.query(
      `UPDATE recipes
       SET name = $2,
           level = $3,
           category = $4,
           ingredients = $5,
           instructions = $6,
           note = $7,
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, name, level, category, ingredients, instructions, note, created_at, updated_at`,
      [id, name, level, category, ingredients, instructions, note],
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating recipe:", error);
    return res.status(500).json({ error: "Failed to update recipe" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
