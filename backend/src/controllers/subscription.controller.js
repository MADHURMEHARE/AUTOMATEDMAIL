import Subscription from "../models/subscription.model.js";
import sendEmail from "../utils/sendEmail.js";
/* ===============================
   CREATE SUBSCRIPTION
================================ */
export const createSubscription = async (req, res) => {
  try {
    console.log("📩 Incoming request body:", req.body);

    const subscription = await Subscription.create(req.body);

    console.log("✅ Subscription saved:", subscription._id);

    res.status(201).json(subscription);
  } catch (error) {
    console.error("❌ Backend error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

/* ===============================
   GET ALL SUBSCRIPTIONS
================================ */
export const getSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find().sort({ endDate: 1 });

    res.status(200).json(subscriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

