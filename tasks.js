const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const Tasks = require("../models/task");

const router = express.Router();

// Turns Mongoose validation errors into a list of readable messages
const validationMessages = (error) =>
  error && error.errors ? Object.values(error.errors).map((e) => e.message) : [error.message];

// Fields a client is allowed to set (the owner is always taken from the token)
const pickTaskFields = (body) => {
  const allowed = ["title", "description", "dueDate", "time", "category", "completed"];
  return Object.fromEntries(Object.entries(body).filter(([key]) => allowed.includes(key)));
};

// ---------- Image upload setup ----------
const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => cb(null, `${req.params.id}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (/^image\/(png|jpe?g|gif|webp)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error("Only PNG, JPG, GIF or WEBP images are allowed"));
  },
});

// ---------- Routes (all scoped to the logged-in user) ----------

// GET /api/tasks - all tasks of the current user
router.get("/", async (req, res) => {
  try {
    const tasks = await Tasks.find({ user: req.user.id });
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, msg: error.message });
  }
});

// GET /api/tasks/date/:day/:month/:year - tasks due on a given date
router.get("/date/:day/:month/:year", async (req, res) => {
  try {
    const { day, month, year } = req.params;
    const tasks = await Tasks.find({ user: req.user.id, dueDate: `${day}/${month}/${year}` });
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, msg: error.message });
  }
});

// GET /api/tasks/:id - a single task
router.get("/:id", async (req, res) => {
  try {
    const task = await Tasks.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, msg: "Task not found" });
    res.json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, msg: error.message });
  }
});

// POST /api/tasks/add - create a task
router.post("/add", async (req, res) => {
  try {
    const task = await Tasks.create({ ...pickTaskFields(req.body), user: req.user.id });
    res.status(201).json({ success: true, msg: "Task created successfully", data: task });
  } catch (error) {
    res.status(400).json({ success: false, msg: validationMessages(error) });
  }
});

// POST /api/tasks/:id/image - attach an image to a task (form field name: "image")
router.post("/:id/image", async (req, res) => {
  try {
    const task = await Tasks.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, msg: "Task not found" });
  } catch (error) {
    return res.status(400).json({ success: false, msg: error.message });
  }

  upload.single("image")(req, res, async (err) => {
    if (err) return res.status(400).json({ success: false, msg: err.message });
    if (!req.file) return res.status(400).json({ success: false, msg: "No image received" });

    try {
      const task = await Tasks.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        { path: `/uploads/${req.file.filename}` },
        { new: true }
      );
      res.json({ success: true, msg: "Image uploaded successfully", data: task });
    } catch (error) {
      res.status(500).json({ success: false, msg: error.message });
    }
  });
});

// PUT /api/tasks/:id - update a task
router.put("/:id", async (req, res) => {
  try {
    const updatedTask = await Tasks.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: pickTaskFields(req.body) },
      { new: true, runValidators: true }
    );
    if (!updatedTask) return res.status(404).json({ success: false, msg: "Task not found" });
    res.json({ success: true, msg: "Task updated successfully", task: updatedTask });
  } catch (error) {
    res.status(400).json({ success: false, msg: validationMessages(error) });
  }
});

// DELETE /api/tasks/:id - delete a task and its image
router.delete("/:id", async (req, res) => {
  try {
    const task = await Tasks.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, msg: "Task not found" });

    if (task.path && task.path.startsWith("/uploads/")) {
      fs.unlink(path.join(UPLOAD_DIR, path.basename(task.path)), () => {});
    }
    res.json({ success: true, msg: "Task deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, msg: error.message });
  }
});

module.exports = router;
