require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Classroom = require("./models/Classroom");
const Student = require("./models/Student");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect(process.env.DBURL);
    console.log("DB is connected");
  } catch (error) {
    console.log(error);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({ msg: "Welcome from Classroom home" });
});

app.post("/students", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ msg: "Missing Data" });
    const student = await Student.create({ name, email });
    res.status(201).json({ success: true, count: 1, data: [student] });
  } catch (error) {
    if (error.code === 11000) {
      res.status(409).json({ msg: "user with this email already exists." });
    } else {
      console.error(error);
      res.status(500).json({ message: "An unexpected error occurred." });
    }
  }
});

app.delete("/students", async (req, res) => {
  try {
    const { studentId } = req.body;
    const existedStudent = await Student.findByIdAndDelete(studentId);
    res.status(200).json({
      sucess: true,
      count: 1,
      msg: "Delete Done!",
      data: existedStudent,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "An unexpected error occurred." });
  }
});

app.get("/classrooms", async (req, res) => {
  try {
    const classrooms = await Classroom.find().populate("students", "name");
    res
      .status(200)
      .json({ success: true, count: classrooms.length, data: classrooms });
  } catch (error) {
    console.log(error);
  }
});

app.post("/classrooms", async (req, res) => {
  try {
    const { name, students } = req.body;
    if (!name || !students || students.length === 0)
      return res.status(400).json({ msg: "Missed Data" });

    const classroom = await Classroom.create({ name, students });
    res.status(201).json({ success: true, count: 1, data: [classroom] });
  } catch (error) {
    console.log(error);
  }
});

app.delete("/classrooms", async (req, res) => {
  try {
    const { classId } = req.body;
    const existedClass = await Classroom.findByIdAndDelete(classId);
    res.status(200).json({
      sucess: true,
      count: 1,
      msg: "Delete Done!",
      data: existedClass,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "An unexpected error occurred." });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
