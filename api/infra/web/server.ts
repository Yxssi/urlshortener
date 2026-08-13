import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import rateLimit from "express-rate-limit";
import { Pool } from "pg";

import { config } from "../config";
import { URLController } from "../../adapters/web/express/urlController";
import { URLService } from "../../app/services/urlService";
import { PostgresURLRepository } from "../../adapters/database/postgresURLRepository";
import { MockURLRepository } from "../../adapters/database/MockURLRepository";
import { URLRepository } from "../../domain/ports/urlRepository";

function createRepository(): URLRepository {
  if (config.databaseUrl) {
    const pool = new Pool({ connectionString: config.databaseUrl });
    return new PostgresURLRepository(pool);
  }
  return new MockURLRepository();
}

const app = express();

app.use(
  cors({
    origin: config.frontendOrigin || true,
    credentials: false,
  })
);
app.use(bodyParser.json());

const shortenLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many shorten requests, please try again later" },
});

const urlRepository = createRepository();
const urlService = new URLService(urlRepository, config.baseUrl);
const urlController = new URLController(urlService);

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.post("/", shortenLimiter, urlController.shortenUrl);
app.get("/:id", urlController.redirectUrl);
app.delete("/:id", urlController.deleteShortUrl);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  if (err.message === "URL is required" || err.message === "Invalid URL format" || err.message === "Only HTTP and HTTPS URLs are supported") {
    return res.status(400).json({ message: err.message });
  }
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(config.port, () => {
  console.log(`Server is running on ${config.baseUrl}:${config.port}`);
});
