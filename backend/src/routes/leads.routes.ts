import { Router } from "express";
import { addLead, claimFinishedLead, listLeads, updateLeadStatus } from "../controllers/leads.controller.ts";
import { validateFields } from "../middlewares/validateFields.ts";
import { verifyToken } from "../middlewares/verifyToken.ts";
import {
  validateCreateLead,
  validateLeadId,
  validateListLeads,
  validateStatus,
} from "../validators/leads.validators.ts";

// Leads: todas las rutas exigen sesión (vendedores y administradores)
const leadsRoutes = Router();

leadsRoutes.use(verifyToken);

leadsRoutes.get("/", validateListLeads, validateFields, listLeads);
leadsRoutes.post("/", validateCreateLead, validateFields, addLead);
leadsRoutes.patch("/:id/status", validateLeadId, validateStatus, validateFields, updateLeadStatus);
leadsRoutes.post("/:id/claim", validateLeadId, validateFields, claimFinishedLead);

export default leadsRoutes;
