import { useAuthenticatedUser } from "@/features/auth/hooks/useAuthenticatedUser";
import { expenseService } from "@/features/expenses/services/expenseService";
import { Expense, ExpenseInputDto } from "@/features/expenses/types/Expense";
import {
  createContext,
  ReactNode,
  useEffect,
  useReducer,
  useState,
} from "react";

type ExpensesContextType = {
  expenses: Expense[];
  addExpense: (expense: ExpenseInputDto) => Promise<void>;
  updateExpense: (id: string, expense: ExpenseInputDto) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  // loading the list
  isLoading: boolean;
  loadError: string;
  reload: () => void;
  // add / update / delete
  isSaving: boolean;
  saveError: string;
  clearSaveError: () => void;
};

type ExpensesAction =
  | { type: "ADD"; payload: Expense }
  | { type: "UPDATE"; payload: { id: string; expense: ExpenseInputDto } }
  | { type: "DELETE"; payload: string }
  | { type: "SET"; payload: Expense[] };

export const ExpensesContext = createContext<ExpensesContextType>({
  expenses: [],
  addExpense: async () => {},
  updateExpense: async () => {},
  deleteExpense: async () => {},
  isLoading: false,
  loadError: "",
  reload: () => {},
  isSaving: false,
  saveError: "",
  clearSaveError: () => {},
});

function expensesReducer(state: Expense[], action: ExpensesAction): Expense[] {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];
    case "UPDATE":
      return state.map((expense) => {
        if (expense.id === action.payload.id) {
          return { ...action.payload.expense, id: expense.id };
        }
        return expense;
      });

    case "DELETE":
      return state.filter((expense) => expense.id !== action.payload);
    case "SET":
      return action.payload;
    default:
      return state;
  }
}

export default function ExpensesContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string>("");
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [expensesState, dispatch] = useReducer(expensesReducer, []);

  const authCtx = useAuthenticatedUser();

  async function save(errorMessage: string, operation: () => Promise<void>) {
    setIsSaving(true);
    setSaveError("");
    try {
      await operation();
    } catch (e) {
      setSaveError(errorMessage);
      throw e;
    } finally {
      setIsSaving(false);
    }
  }

  function addExpense(expense: ExpenseInputDto) {
    return save("An error occurred while adding expense.", async () => {
      const firebaseId = await expenseService.add(authCtx.id, expense);
      dispatch({ type: "ADD", payload: { id: firebaseId, ...expense } });
    });
  }

  function updateExpense(id: string, expense: ExpenseInputDto) {
    return save("An error occurred while updating expense.", async () => {
      await expenseService.update(authCtx.id, id, expense);
      dispatch({ type: "UPDATE", payload: { id, expense } });
    });
  }

  function deleteExpense(id: string) {
    return save("An error occurred while deleting expense.", async () => {
      await expenseService.delete(authCtx.id, id);
      dispatch({ type: "DELETE", payload: id });
    });
  }

  function clearSaveError() {
    setSaveError("");
  }

  // Called from event handlers (not from an effect), so the state updates
  // below are fine. Bumping reloadKey re-runs the loading effect.
  function reload() {
    setLoadError("");
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }

  const value = {
    expenses: expensesState,
    addExpense,
    updateExpense,
    deleteExpense,
    isLoading,
    loadError,
    reload,
    isSaving,
    saveError,
    clearSaveError,
  };

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const expenses = await expenseService.get(authCtx.id);
        if (!cancelled) dispatch({ type: "SET", payload: expenses });
      } catch {
        if (!cancelled) {
          setLoadError("An error occurred while getting expenses.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [reloadKey, authCtx.id]);

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}
