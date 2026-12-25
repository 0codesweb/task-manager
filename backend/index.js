import e from "express";
import "dotenv/config";
import connectToDb from "./config/db.js";
import taskRouter from "./routes/task.routes.js";
import userRouter from "./routes/user.routes.js";
import cors from "cors";
import path from "path";

const app = e();
const SITE_URL = process.env.SITE_URL;
const PORT = process.env.PORT || 10000;

app.use(e.json());
app.use(
  cors({
    origin: "https://bucketlist-osim.onrender.com",
  }),
);
app.use("/api/v1", taskRouter);
app.use("/api/v1/users", userRouter);

const publicDir = path.resolve("public");
app.use(e.static(publicDir));
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, async () => {
  try {
    await connectToDb();
    console.log(`Server is running at - ${SITE_URL}:${PORT}`);
  } catch (error) {
    console.log("Internal server error: ", error.message);
  }
});
