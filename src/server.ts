import express, { type RequestHandler } from "express";
import config from "./config/index.js"
import connectDB from "./db/index.js";
import handleErrors from "./errors/index.js";
import indexRouter from "./routes/index.routes.js";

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

// ℹ️ Defines the server port (default: 5005)
const port = process.env.PORT || 5005;

// ℹ️ Start the server locally. Serverless platforms like Vercel handle this automatically.
app.listen(port, () => {
  console.log(`Server listening. Local access on http://localhost:${port}`);
});
