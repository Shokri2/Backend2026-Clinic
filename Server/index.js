import "dotenv/config";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const missing = ["MONGO_URI", "JWT_SECRET"].filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

const port = process.env.PORT || 3000;

await connectDB();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
