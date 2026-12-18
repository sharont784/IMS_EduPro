import { Router } from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/authorizeRole.js";

const testRouter = Router();

testRouter.get(
  "/admin",
  verifyToken,
  authorizeRole("ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Admin!",
      user: req.user
    });
  }
);

export default testRouter;