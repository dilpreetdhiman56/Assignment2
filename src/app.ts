import express from "express";
import morgan from "morgan";
import healthRoutes from "./api/v1/routes/health";

const app = express();

// Middleware
app.use(express.json());
app.use(morgan("combined"));

// Default root route
app.get("/", (_req, res) => {
  res.send("Hello World!");
});

// Routes
app.use("/health", healthRoutes);

export default app;
