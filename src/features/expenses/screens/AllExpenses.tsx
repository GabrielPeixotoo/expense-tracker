import ExpensesOutput from "@/features/expenses/components/ExpensesOutput";
import ErrorOverlay from "@/components/ui/ErrorOverlay";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import { ExpensesContext } from "@/features/expenses/store/expenses-context";
import { useContext } from "react";

export default function AllExpenses() {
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

  const sorted = [...expenses].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  return <ExpensesOutput expenses={sorted} period={"Total"} />;
}
