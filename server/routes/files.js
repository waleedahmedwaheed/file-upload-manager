import express from "express";
import fs from "fs";
import path from "path";
import { upload } from "../middleware/upload.js";

const router = express.Router();
const UPLOAD_DIR = "uploads";

router.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    filename: req.file.filename,
    originalName: req.file.originalname,
    size: req.file.size
  });
});

router.get("/", (req, res) => {
  const files = fs.readdirSync(UPLOAD_DIR);
  res.json(files);
});

router.get("/:name", (req, res) => {
  const filePath = path.join(UPLOAD_DIR, req.params.name);
  res.sendFile(path.resolve(filePath));
});

router.delete("/:name", (req, res) => {
  fs.unlinkSync(path.join(UPLOAD_DIR, req.params.name));
  res.json({ success: true });
});

export default router;
