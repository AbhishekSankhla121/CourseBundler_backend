// importing packages start//
import express from "express";
import { config } from "dotenv";
import ErrorMiddleware from './middlewares/Error.js'
import cookieParser from "cookie-parser"
import cors from 'cors'
// importing packages end//

// importing Routes start//
import course from './routes/courseRoutes.js'
import user from './routes/userRoutes.js'
import payments from './routes/paymentRoute.js'
import other from './routes/otherRoutes.js'
import { Stats } from "./models/Stats.js";
// importing Routes end//


config({
    path: "./config/config.env"
});
const app = express();
app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(cookieParser());

app.use(
  cors({
    origin: [process.env.FRONTEND_URL,"http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);




app.use("/api/v1", course);
app.use("/api/v1", user);
app.use("/api/v1", payments);
app.use("/api/v1", other);
app.get("/", (req, res) => {
    res.send(`<h1>Site is Working. <a href=${process.env.FRONTEND_URL}>click here</a> to visit frontend: </h1>`);
})

app.get("/api/v1/cron/monthly-stats", async (req, res) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ success: false });
  }
  try {
    await Stats.create({});
    res.json({ success: true });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ success: false });
  }
});
export default app;



app.use(ErrorMiddleware);
