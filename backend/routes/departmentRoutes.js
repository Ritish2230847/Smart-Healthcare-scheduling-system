import express from "express";
import Department from "../models/Department.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const dept = new Department(req.body);
    await dept.save();
    res.status(201).json({ message: "Department saved successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save department" });
  }
});

export default router;
