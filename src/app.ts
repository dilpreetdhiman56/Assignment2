import express from "express";
import morgan from "morgan";
import employeeRoutes from "./api/v1/routes/employeeRoutes";
import branchRoutes from "./api/v1/routes/branchRoutes";
import { getHelmetConfig } from "../config/helmetConfig";
import cors from "cors"
import { getCorsOptions } from "../config/corsConfig";
import setupSwagger from "../config/swagger";
const app = express();

// Apply basic Helmet security
app.use(getHelmetConfig);

app.use(cors(getCorsOptions()));
// Middleware
app.use(express.json());
app.use(morgan("combined"));

// Default root route
app.get("/", (_req, res) => {
  res.send("Hello World!");
});
// Setup Swagger
setupSwagger(app);
// Routes
//@ts-ignore
app.get("/health", (req, res) => {
    res.json({
        status: 200,
        text: "Server is healthy"});
});

app.use("/api/v1/employees", employeeRoutes);
app.use("/api/v1/branches", branchRoutes);

export default app;
