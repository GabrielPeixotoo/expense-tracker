import { authApi } from "@/utils/api";
import { User } from "../types/user";

const RESOURCE = '/accounts';

type FirebaseResponse = {
    email: string,
    idToken: string,
    expiresIn: string
}

export const authService = {
    async login(email: string, password: string): Promise<User> {
        const { data } = await authApi.post<FirebaseResponse>(`${RESOURCE}:signInWithPassword`, { email, password, "returnSecureToken": true });


        return {
            email: data.email,
            token: data.idToken
        }



    },
    async signUp(email: string, password: string): Promise<User> {
        const { data } = await authApi.post<FirebaseResponse>(`${RESOURCE}:signUp`, { email, password, "returnSecureToken": true });
        return {
            email: data.email,
            token: data.idToken
        }
    },
}