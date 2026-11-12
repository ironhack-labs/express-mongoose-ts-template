
import type { Application } from "express";
import express from "express";
import cors from "cors";
import logger from "morgan";

function config(app: Application): void {
  // ℹ️ Trust the first proxy in front of the application (useful for deployments behind a reverse proxy)
  app.set("trust proxy", 1);

  // ℹ️ Enable CORS to allow requests from the specified origin
  app.use(
    cors({
      origin: process.env.ORIGIN,
    })
  );

  // ℹ️ Log incoming HTTP requests in the console (useful for development and debugging)
  app.use(logger("dev"));

  // ℹ️ Parse incoming JSON request bodies and make the data available through req.body
  app.use(express.json());

  // ℹ️ Parse incoming URL-encoded request bodies (e.g. form submissions) and make the data available through req.body
  app.use(express.urlencoded({ extended: false }));
}

export default config;
