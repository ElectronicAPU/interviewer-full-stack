import multer from "multer";
import { mediaConfig } from "../config/mediaConfig";

export const uploadMedias = multer({
  storage: multer.memoryStorage(),
  defParamCharset: "utf8",
  limits: { files: mediaConfig.maxFiles, fileSize: mediaConfig.maxFileSize },
}).array("medias");
