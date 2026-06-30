import express from "express"
import cors from "cors"
import dotnev from "dotenv"
import zod = require("zod");

dotnev.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

app.get("/api/healt", (req,res) => {
    res.json({
        success: true,
        message:"backend calisiyor"
    })
})

app.listen(PORT, () => {
    console.log(`Server http://localhost:${PORT} adresinde çalışıyor`);
})