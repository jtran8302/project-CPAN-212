
import { Router } from "express";
import * as unitController from "../controllers/unit.controller.js";

export const unitRoutes = Router();

unitRoutes.get("/", unitController.getAllUnits);

unitRoutes.get("/:id", unitController.getUnitById);

unitRoutes.post("/", unitController.createUnit);

unitRoutes.put("/:id", unitController.updateUnit);

unitRoutes.delete("/:id", unitController.deleteUnit);
