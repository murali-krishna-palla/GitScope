const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const githubRoutes = require("./routes/githubRoutes");

const app = express();

connectDB();

app.use(cors({
  origin: [
    "https://git-scope-seven.vercel.app",
    "https://git-scope-git-main-muralis-projects-53a36327.vercel.app",
    "https://git-scope-crwe172bg-muralis-projects-53a36327.vercel.app",
    "http://localhost:5173",
  ],
}));
app.use(express.json());
app.use("/api", githubRoutes);

app.get("/", (req, res) => {
    res.send("GitScope API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});