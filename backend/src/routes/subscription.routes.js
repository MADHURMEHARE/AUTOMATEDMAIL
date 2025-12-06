import express from "express";
import {
  createSubscription,
  getSubscriptions,
} from "../controllers/subscription.controller.js";

const router = express.Router();

router.post("/", createSubscription);
router.get("/", getSubscriptions);

export default router;
