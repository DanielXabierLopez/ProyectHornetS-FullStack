import { Router } from "express";
import { getPrediction, getScan } from "../controllers/scan.controller.ts";
import { verifyToken } from "../middlewares/verifyToken.ts";

// Escaneo de una empresa por su dominio: todas las rutas exigen sesión
const scanRoutes = Router();

scanRoutes.use(verifyToken);

scanRoutes.get("/:domain", getScan);
scanRoutes.get("/:domain/prediction", getPrediction);

export default scanRoutes;
