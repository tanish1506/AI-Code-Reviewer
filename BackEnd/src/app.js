const express = require("express");
const app = express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello World");
})

const aiRoutes = require("./routes/ai.routes")
app.use("/api/ai",aiRoutes);

module.exports = app;