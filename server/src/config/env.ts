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
  WEB_ORIGIN: process.env.WEB_ORIGIN || "http://localhost:3000",
  PORT: process.env.PORT || "4000",
  JWT_SECRET: requireEnv("JWT_SECRET"),
  NODE_ENV: process.env.NODE_ENV || "development",
};
