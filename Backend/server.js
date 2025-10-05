const express = require("express");
require("dotenv").config();
require("./config/db");

const signRoutes = require("./routes/signRoutes"); // ✅ Import route

const app = express();
app.use(express.json());

app.use("/", signRoutes); // ✅ Mount route

app.get("/", (req, res) => {
    res.send("Server is running and DB is connected!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});