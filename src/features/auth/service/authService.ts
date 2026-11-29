import { authApi } from "@/utils/api";

const RESOURCE = '/accounts:signUp';

export const authService = {
    async login(email: string, password: string) { },
    async signUp(email: string, password: string) {

        const response = await authApi.post(RESOURCE, { email, password, "returnSecureToken": true });
        console.log(response);
    },
}