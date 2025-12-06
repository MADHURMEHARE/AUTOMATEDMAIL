import cron from "node-cron";
import Subscription from "../models/subscription.model.js";
// import sendEmail from "../utils/sendEmail.js";  // we keep but won't rely on it now
import sendEmail from "../utils/sendEmail.js";

cron.schedule("*/10 * * * * *", async () => {
  console.log("⏰ Cron job running...");

  try {
    // 1️⃣ Get ALL ACTIVE subscriptions (ignore dates just for testing)
    const expiringSubscriptions = await Subscription.find({ status: "ACTIVE" });

    console.log("📦 Active subscriptions found:", expiringSubscriptions.length);

    // 2️⃣ Loop over them
    for (const sub of expiringSubscriptions) {
      console.log("📧 Sending reminder to:", sub.email);

      // 3️⃣ Call sendEmail (even if Gmail blocks, our log above will show)
      try {
        await sendEmail(
          sub.email,
          "Subscription Expiry Reminder (TEST)",
          `Hello ${sub.name}, this is a TEST reminder from cron job.`
        );
      } catch (err) {
        console.log("❌ sendEmail failed for:", sub.email, "-", err.message);
      }
    }
  } catch (err) {
    console.error("❌ Cron job error:", err.message);
  }
});
