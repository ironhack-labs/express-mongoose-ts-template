import app from "./app.ts";

// ℹ️ Defines the server port (default: 5005)
const port = process.env.PORT || 5005;

// ℹ️ Start the server locally. Serverless platforms like Vercel handle this automatically.
app.listen(port, () => {
  console.log(`Server listening. Local access on http://localhost:${port}`);
});
