import express from "express";
import cors from "cors";

import "./db/conn.js";

import UserRoutes from "./routes/UserRoutes.js";
import PetRoutes from "./routes/PetRoutes.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:5173",
  }),
);

app.use(express.static("public"));

app.use("/users", UserRoutes);
app.use("/pets", PetRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
