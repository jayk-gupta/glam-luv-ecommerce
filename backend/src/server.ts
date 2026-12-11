// Only used on your laptop (pnpm dev / pnpm start). Vercel uses app.ts directly.
import app from "./app.js";
import { connectDB } from "./db.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`app is running on port ${PORT}`);
});

// Connect at startup so a wrong MONGODB_URI shows up immediately.
connectDB()
  .then((db) => console.log(`Connected to MongoDB database: ${db.connection.name}`))
  .catch((err) => console.error("MongoDB connection error:", err.message));
