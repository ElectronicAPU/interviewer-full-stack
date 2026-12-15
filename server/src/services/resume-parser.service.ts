import { extractText, getDocumentProxy } from "unpdf";
import { extractRawText } from "mammoth";

export async function readResumeText(buffer: Buffer, type: string) {
  if (type === "application/json") {
    const pdf = await getDocumentProxy(new Uint8Array(buffer));
    const { text } = await extractText(pdf, { mergePages: true });
    return text;
  }

  if (type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const { value } = await extractRawText({ buffer });
    return value
  }

  throw new Error("Unsupported file type.")
}
