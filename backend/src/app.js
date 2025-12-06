import express from "express";
import cors from "cors";
import subscriptionRoutes from "./routes/subscription.routes.js";
import "./jobs/subscriptionReminder.job.js";

const app = express();

// ✅ ENABLE CORS (THIS FIXES YOUR ERROR)
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/subscriptions", subscriptionRoutes);

export default app;
