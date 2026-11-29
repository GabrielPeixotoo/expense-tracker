import ErrorOverlay from "@/components/ui/ErrorOverlay";
import ExpensesOutput from "@/features/expenses/components/ExpensesOutput";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import { ExpensesContext } from "@/features/expenses/store/expenses-context";
import { getDateMinusDays } from "@/utils/date";
import { useContext } from "react";

export default function RecentExpenses() {
  const { expenses, isLoading, loadError, reload } =
    useContext(ExpensesContext);

  if (isLoading) {
    return <LoadingOverlay />;
  }

  if (loadError) {
    return (
      <ErrorOverlay
        message={loadError}
        onConfirm={reload}
        buttonLabel="Try again"
      />
    );
  }

  const recentExpenses = expenses.filter((expense) => {
    const today = new Date();

    const date7DaysAgo = getDateMinusDays(today, 7);

    return expense.date > date7DaysAgo;
  });

  const sorted = recentExpenses.sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );
  return <ExpensesOutput expenses={sorted} period={"Last 7 Days"} />;
}
