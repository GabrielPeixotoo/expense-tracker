import { create } from "axios";

const baseAuthUrl = "https://identitytoolkit.googleapis.com/v1";

const firebaseApiKey = process.env.EXPO_PUBLIC_FIREBASE_API_KEY;

if (!firebaseApiKey) {
    throw new Error(
        "EXPO_PUBLIC_FIREBASE_API_KEY is not set. Add it to .env.local and restart Metro with `npx expo start -c`.",
    );
}

export const authApi = create({
    baseURL: baseAuthUrl,
    params: { key: firebaseApiKey },
});