const express = require('express');
const dotenc = require('dotenv');
const cors = require('cors');

const connectDB = require("./config/db");

dotenv .config();

connectDB();

const app = express();

//Middleware

app.use(cors());
app.use(express.json());

//routes

app.use(
    "/api/auth", 
    require("./routes/authRoutes")
);

app.get("/", (req, res) => {
    res.send("LearnTube Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});