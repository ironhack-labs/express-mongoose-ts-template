import express, { type RequestHandler } from "express";
import config from "./config/index.ts"
import connectDB from "./db/index.ts";
import handleErrors from "./errors/index.ts";
import indexRouter from "./routes/index.routes.ts";

// ℹ️ Load environment variables from the .env file (if available)
try {
  process.loadEnvFile()
} catch(error) {
  console.warn(".env file not found, using default environment variables")
}

// ℹ️ Create an instance of the Express application
const app = express(); 

// ℹ️ Apply global middleware and server configurations (CORS, JSON parsing, etc.)
config(app);

// ℹ️ Middleware that ensures a database connection is available before handling each request. Useful for serverless deployments.
const connectDatabase: RequestHandler = async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
};
app.use(connectDatabase);

// ℹ️ Test Route. Can be left and used for waking up the server if idle
app.get("/", (_req, res) => {
  // ℹ️ Prefixing a parameter with an underscore indicates that it is intentionally unused. This convention helps avoid linting warnings.
  res.json({message: "Server is running!"});
});

// 👇 Register the application routes under the /api prefix
app.use("/api", indexRouter);

// ❗ Centralized error handling (must be placed after routes)
handleErrors(app);

// ℹ️ export the Express application instance for use in server.ts or for testing purposes.
export default app;