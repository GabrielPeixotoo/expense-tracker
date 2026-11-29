import { create } from "axios";

const baseURL = process.env.EXPO_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error(
    "EXPO_PUBLIC_API_URL is not set. Copy .env.example to .env.local and restart Metro with `npx expo start -c`.",
  );
}

export const api = create({ baseURL });
