const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db.js");

const userRoutes = require("./routes/userRoutes.js");
const articleRoutes = require("./routes/articleRoutes.js")
const adminRoutes = require("./routes/adminRoutes.js")
const commentsRoutes = require("./routes/commentsRoutes.js")

const app = express();

app.use(express.json());

connectDB();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

// User Routes
app.use("/api/users",userRoutes);

app.use("/api/articles",articleRoutes)

app.use("/api/admin",adminRoutes)

app.use("/api/comments",commentsRoutes)

app.listen(PORT, () => {
    console.log(`Server Started on Port ${PORT}`);
});