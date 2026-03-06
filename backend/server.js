const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const githubRoutes = require("./routes/githubRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", githubRoutes);

app.get("/", (req, res) => {
    res.send("GitScope API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});