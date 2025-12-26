import dotenv from "dotenv";
dotenv.config();

function getEnvVar(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}

const env = {
    TELEGRAM_BOT_TOKEN: getEnvVar("TELEGRAM_BOT_TOKEN"),
    GEMINI_API_KEY: getEnvVar("GEMINI_API_KEY"),
    TWITTER_API_KEY: getEnvVar("TWITTER_API_KEY"),
    TWITTER_API_SECRET: getEnvVar("TWITTER_API_SECRET"),
    TWITTER_ACCESS_TOKEN: getEnvVar("TWITTER_ACCESS_TOKEN"),
    TWITTER_ACCESS_SECRET: getEnvVar("TWITTER_ACCESS_SECRET")
}

export default env;