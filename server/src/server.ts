
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { verifyMailConnection } from "./config/mail.js";
import { env } from "./config/env.js";

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDatabase();

    // Verify SMTP connection
    try {
      await verifyMailConnection();
    } catch (error) {
      console.error("SMTP connection failed:", error);
      console.warn("Email OTP delivery may not work until SMTP is configured.");
    }

    // Start Express server
    app.listen(env.PORT, () => {
      console.log("------------------------------------");
      console.log("MERN Production Boilerplate");
      console.log(`Server running on port ${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`API URL: http://localhost:${env.PORT}`);
      console.log("------------------------------------");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
