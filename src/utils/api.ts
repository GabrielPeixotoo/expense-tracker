import { create } from "axios";

const baseURL = process.env.EXPO_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error(
    "EXPO_PUBLIC_API_URL is not set. Copy .env.example to .env.local and restart Metro with `npx expo start -c`.",
  );
}


let authToken = "";

export function setAuthToken(token: string) {
  authToken = token;
}

export const api = create({ baseURL });

api.interceptors.request.use((config) => {
  if (authToken) config.params = { ...config.params, auth: authToken };
  return config;
});


