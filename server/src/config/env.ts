const requireEnv = (name: string) => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name} in .env`);
    process.exit(1);
  }

  return value;
};

export const env = {
  DATABASE_URL: requireEnv("DATABASE_URL"),
  OLLAMA_URL: process.env.OLLAMA_URL || "http://localhost:5123",
  OLLAMA_MODEL: process.env.OLLAMA_MODEL || "qwen3:8b",
  API_URL : process.env.API_URL || "http://localhost:4000",
  WEB_ORIGIN: process.env.WEB_ORIGIN || "http://localhost:3000",
  PORT: process.env.PORT || "4000",
  JWT_SECRET: requireEnv("JWT_SECRET"),
  NODE_ENV: process.env.NODE_ENV || "development",
  AWS_REGION: requireEnv("AWS_REGION"),
  AWS_BUCKET_NAME: requireEnv("AWS_BUCKET_NAME"),
  AWS_ACCESS_KEY_ID: requireEnv("AWS_ACCESS_KEY_ID"),
  AWS_SECRET_ACCESS_KEY: requireEnv("AWS_SECRET_ACCESS_KEY"),
};
