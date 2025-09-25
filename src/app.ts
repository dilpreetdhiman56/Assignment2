import express from "express";
import morgan from "morgan";
import employeeRoutes from "./api/v1/routes/employeeRoutes";

const app = express();

// Middleware
app.use(express.json());
app.use(morgan("combined"));

// Default root route
app.get("/", (_req, res) => {
  res.send("Hello World!");
});

// Routes
//@ts-ignore
app.get("/health", (req, res) => {
    res.json({
        status: 200,
        text: "Server is healthy"});
});

app.use("/api/v1/employees", employeeRoutes);

export default app;
