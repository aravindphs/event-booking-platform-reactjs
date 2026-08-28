const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Student = require("./models/Student");

dotenv.config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(() => {

        console.log("MongoDB Connected Successfully");

    })
    .catch((error) => {

        console.log("MongoDB Connection Failed");
        console.log(error.message);

    });

       app.get("/", (req, res) => {
        res.send("Student API is running");
    });

app.get("/api/students", async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch (error) {

        res.status(500).json({
            message: "Failed to get students",
            error: error.message
        });

    }

});

app.post("/api/students", async (req, res) => {
    try {
        const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age,
            course: req.body.course
        });
        res.status(201).json({
            message: "Student added successfully",
            student: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to add student",
            error: error.message
        });
    }
});

app.put("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
            message: "Student updated successfully",
            student: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to update student",
            error: error.message
        });
    }
});

app.delete("/api/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
            message: "Student deleted successfully",
            student: student
        });
    } catch (error) {
        res.status(400).json({
            message: "Failed to delete student",
            error: error.message
        });

    }

});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});