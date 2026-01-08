import express from "express";
import cors from "cors";
import fileRoutes from "./routes/files.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/files", fileRoutes);
app.use("/uploads", express.static("uploads"));

app.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000")
);
