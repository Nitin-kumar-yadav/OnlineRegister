import dotenv from "dotenv";
dotenv.config();

import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./connection/db.js";
import registerRouter from "./routes/register.route.js";
import userRouter from "./routes/user.route.js";
import { seedAdmin } from "./lib/seedAdmin.js";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    process.env.CORS_ORIGIN,
].filter(Boolean);

const app = express();
app.set("trust proxy", true);
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3001;

// TODO: API routes
app.use("/api/register", registerRouter);
app.use("/api/user", userRouter);

// TODO: Serve frontend static files in production
if (process.env.NODE_ENV === "production") {
    const frontendDist = path.join(__dirname, "../../frontend/dist");
    app.use(express.static(frontendDist));

    // TODO: All non-API routes serve index.html (SPA client-side routing)
    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.join(frontendDist, "index.html"));
    });
}

app.use((err, req, res, next) => {
    console.log(err)
    return res.status(500).json({
        success: false,
        message: "Something went wrong",
        error: err.message,
    })
})

app.listen(PORT, async () => {
    try {
        console.log(`Server started at http://localhost:${PORT}`);
        await connectDB();
        await seedAdmin();
    } catch (error) {
        console.log(`Failed to start server`, error);
        throw error;
    }
});
