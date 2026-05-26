const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db.js");

const userRoutes = require("./routes/UsersRoutes.js");

const app = express();

app.use(express.json());

connectDB();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

// User Routes
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
    console.log(`Server Started on Port ${PORT}`);
});