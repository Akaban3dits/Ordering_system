import dotenv from "dotenv";
import express, { Application } from "express";
import morgan from "morgan";
import errorHandler from "./middlewares/errorHandler";
import corsMiddleware from "./middlewares/corsMiddleware";
import rateLimiterMiddleware from "./middlewares/rateLimiter";
import { initializeDatabase } from "./config/database";
import router from "./routes/index";
import path from "path";
import multer from "multer";

dotenv.config();

const app: Application = express();

// Middlewares de body parsing
app.use(express.json()); // application/json
app.use(express.urlencoded({ extended: true })); // application/x-www-form-urlencoded

// Servir archivos estáticos
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Middlewares de terceros
app.use(morgan("dev"));
app.use(corsMiddleware);
app.use(rateLimiterMiddleware);

// Rutas principales
app.use("/api", router);

// Middleware de manejo de errores
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    errorHandler(err, req, res, next);
  }
);

// Inicio del servidor
const startServer = async () => {
  try {
    await initializeDatabase();
    console.log("Database and models initialized successfully.");

    const PORT = Number(process.env.PORT) || 3000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running at http://0.0.0.0:${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server: ", error);
    process.exit(1);
  }
};

// Manejo de errores globales
process.on("unhandledRejection", (error: Error) => {
  console.error("Unhandled Rejection:", error);
});

process.on("uncaughtException", (error: Error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

startServer();
