import express from "express";
import { config } from "dotenv";
import cors from "cors";
import fileUpload from "express-fileupload";
import cookieParser from "cookie-parser";
import { dbConnection } from "./database/DbConnection.js";
import MessageRouter from "./router/MessageRouter.js";
import { errorMiddleware } from "./middlewares/ErrorMiddleware.js";
import UserRouter from "./router/UserRouter.js";
import AppointmentRouter from "./router/AppointmentRouter.js";
import MediaRouter from "./router/MediaRouter.js";

const app = express();
config({ path: "./.env" });

app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,
      "http://localhost:3000",
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  }),
);

app.use("/api/v1/message", MessageRouter);
app.use("/api/v1/user", UserRouter);
app.use("/api/v1/appointment", AppointmentRouter);
app.use("/api/v1/media", MediaRouter);

dbConnection();

app.use(errorMiddleware);
export default app;
