
import { Router, Request, Response } from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import allowRoles from "../middlewares/roleMiddleware.js";

const router = Router();

// Only authenticated admins can access this route
router.get(
  "/dashboard",
  authMiddleware,
  allowRoles("admin"),
  (_req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: "Welcome to the Admin Dashboard",
    });
  }
);

export default router;
