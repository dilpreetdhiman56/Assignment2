// src/api/v1/routes/health.ts
import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).send("Server is healthy");
});

export default router;
