const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [6, "Title must be at least 6 characters"],
      maxlength: [40, "Title must be at most 40 characters"],
    },
    description: {
      type: String,
      required: false,
    },
    dueDate: {
      type: String,
      required: [true, "Date is required"],
      validate: {
        validator: (value) => value !== "dd-mm-yyyy",
        message: () => "Date is required",
      },
    },
    time: {
      type: String,
      required: [true, "Time is required"],
      validate: {
        validator: (value) => value !== ":",
        message: () => "Time is required",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
    },
    path: {
      type: String,
      default: "/",
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("task", taskSchema);
