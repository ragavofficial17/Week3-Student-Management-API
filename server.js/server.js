const express = require("express");
const db = require("../config/db");
const studentRoutes = require("../routes/studentRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Management API is Running!");
});

// Student API routes
app.use("/api/students", studentRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});