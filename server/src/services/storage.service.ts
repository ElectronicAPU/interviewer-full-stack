import { GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { env } from "../config/env";
import { s3 } from "../config/s3";

export async function uploadFile(key: string, file: Express.Multer.File) {
  await s3.send(
    new PutObjectCommand({
      Bucket: env.AWS_BUCKET_NAME,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    }),
  );
}

export async function getFile(key: string) {
  const file = await s3.send(new GetObjectCommand({ Bucket: env.AWS_BUCKET_NAME, Key: key }));
  const bytes = await file.Body!.transformToByteArray();
  return Buffer.from(bytes);
}
