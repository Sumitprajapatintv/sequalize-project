import express, { Request, Response } from "express";
import connectToDatabase from "./model/index";
import userRouter from "./routes/user";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/user", userRouter);

app.get("/", (req: Request, res: Response) => {
    res.send("ES6 + TypeScript + Node 🚀");
});

async function bootstrap() {
  await connectToDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
  process.exitCode = 1;
});