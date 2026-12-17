
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { testDbConnection } from "./config/database";
import authRoutes from "./routes/authRoutes";
import categoryRoutes from './routes/categoryRoutes'
import foodRoutes from './routes/foodRoutes'
import orderRoutes from './routes/orderRoutes'
import cartRoutes from './routes/cartRoutes'
import customizationRoutes from './routes/customizationRoutes'
import foodCustomizationRoutes from './routes/foodCustomizationRoutes'
import ingredientRoutes from './routes/ingredientRoutes'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

const startServer = async () => {
    app.use(express.json());
    app.use(cors());

    app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

    // Authentication routes
    app.use("/api/auth", authRoutes);
    app.use("/api/categories", categoryRoutes);
    app.use("/api/food", foodRoutes);
    app.use("/api/orders", orderRoutes);
    app.use("/api/cart", cartRoutes);
    app.use("/api/customization", customizationRoutes);
    app.use('/api/food-customizations', foodCustomizationRoutes)
    app.use('/api/ingredients', ingredientRoutes)

    try {
        await testDbConnection();
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }

    app.listen(PORT, () => {
        console.log(`http://localhost:${PORT}`);
    });
};

startServer();
