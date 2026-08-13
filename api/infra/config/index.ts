import dotenv from "dotenv";

dotenv.config();

const isProduction = process.env.NODE_ENV === "production";

export const config = {
  port: parseInt(process.env.PORT || "8080", 10),
  baseUrl: process.env.BASE_URL || "http://localhost:8080",
  databaseUrl: process.env.DATABASE_URL || "",
  frontendOrigin: process.env.FRONTEND_ORIGIN || (isProduction ? "" : "http://localhost:5173"),
  nodeEnv: process.env.NODE_ENV || "development",
};
