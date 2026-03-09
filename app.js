const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// MongoDB connection
mongoose.connect("mongodb://mongo:27017/mydatabase")
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Node.js App connected to MongoDB 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
