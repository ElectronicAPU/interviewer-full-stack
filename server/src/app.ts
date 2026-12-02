import express from "express";
import { cors } from "./middleware/cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middleware/error-handler";
import { notFound } from "./middleware/not-found";
import routes from "./routes/index.js";
import { requestTimestamp } from "./middleware/request-timestamp";
import { requireAuth } from "./middleware/require-auth";
import { getUpload } from "./controllers/media.controller";

const app = express();

app.use(cors);
app.use(express.json());
app.use(cookieParser());
app.use(requestTimestamp);
app.use("/api/v1", routes);
app.get("/uploads/:filename", requireAuth, getUpload);
app.use(notFound);
app.use(errorHandler);

export default app;
