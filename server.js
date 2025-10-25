import express from "express";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

// routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("SQLite + Node.js API is running 🚀");
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
