import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import healthRoutes from "./routes/health.routes";
import productRoutes from "./routes/products.routes"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT =  5001;

app.use("/api/health", healthRoutes);

app.use("/api/products",productRoutes);

app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} adresinde çalışıyor`);
});