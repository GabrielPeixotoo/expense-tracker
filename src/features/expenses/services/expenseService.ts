import { Expense, ExpenseInputDto } from "@/features/expenses/types/Expense";
import { api } from "@/utils/api";


type FirebaseExpenseItem = {
    amount: number;
    date: string;
    description: string;
};

type FirebaseExpenseResponse = Record<string, FirebaseExpenseItem> | null;

const collection = (userId: string) => `/users/${userId}/expenses`;

export const expenseService = {
    async add(userId: string, expense: ExpenseInputDto) {
        const response = await api.post(`${collection(userId)}.json`, expense);
        return response.data.name;
    },

    async update(userId: string, id: string, expense: ExpenseInputDto) {
        await api.put(`${collection(userId)}/${id}.json`, expense);
    },

    async delete(userId: string, id: string) {
        await api.delete(`${collection(userId)}/${id}.json`);
    },

    async get(userId: string,): Promise<Expense[]> {
        const { data } = await api.get<FirebaseExpenseResponse>(`${collection(userId)}.json`);
        const expenses: Expense[] = [];
        if (!data) {
            return expenses;
        }
        for (const key in data) {
            const item = data[key];

            expenses.push({
                id: key,
                amount: item?.amount ?? 0,
                date: item !== null ? new Date(item.date) : new Date(),
                description: item?.description ?? '',
            })
        }

        return expenses;
    }
}