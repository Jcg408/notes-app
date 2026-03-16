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
app.get("/api/notes", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, priority, category, description, created_at, updated_at FROM notes ORDER BY created_at DESC",
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

app.post("/api/notes", async (req, res) => {
  try {
    const { title, priority, category, description } = req.body || {};

    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "Title and Description are required" });
    }

    const result = await pool.query(
      `INSERT INTO notes (title, priority, category, description)
       VALUES ($1, $2, $3, $4)
       RETURNING id, title, priority, category, description, created_at, updated_at`,
      [title, priority, category, description],
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating note:", error);
    res.status(500).json({ error: "Failed to create note" });
  }
});

app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM notes
       WHERE id = $1
       RETURNING id`,
      [id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    return res.status(204).send(); // or res.json({ message: "Deleted" })
  } catch (error) {
    console.error("Error deleting note:", error);
    return res.status(500).json({ error: "Failed to delete note" });
  }
});

app.put("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, priority, category, description } = req.body || {};

    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "Title and Description are required" });
    }

    const result = await pool.query(
      `UPDATE notes
       SET title = $2,
           priority = $3,
           category = $4,
           description = $5,
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, title, priority, category, description, created_at, updated_at`,
      [id, title, priority, category, description],
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating note:", error);
    return res.status(500).json({ error: "Failed to update note" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
