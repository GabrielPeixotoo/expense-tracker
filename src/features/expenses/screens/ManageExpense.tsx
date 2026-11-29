import ExpenseForm from "@/features/expenses/components/ExpenseForm";
import ErrorOverlay from "@/components/ui/ErrorOverlay";
import IconButton from "@/components/ui/IconButton";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import { GlobalStyles } from "@/constants/styles";
import { useRoute } from "@/navigation/useRoute";
import { ExpensesContext } from "@/features/expenses/store/expenses-context";
import { Expense } from "@/features/expenses/types/Expense";
import { useNavigation } from "@react-navigation/native";
import { useContext, useLayoutEffect } from "react";
import { StyleSheet, View } from "react-native";

export default function ManageExpense() {
  const navigation = useNavigation();

  const route = useRoute<"ManageExpense">();

  const expenseId = route.params?.expenseId ?? "";

  const isEditing = !!expenseId;

  const expenseCtx = useContext(ExpensesContext);

  const selectedExpense = expenseCtx.expenses.find(
    (expense) => expense.id === expenseId,
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [isEditing, navigation]);

  async function deleteExpenseHandler() {
    try {
      await expenseCtx.deleteExpense(expenseId);
      navigation.goBack();
    } catch {
      // stay on the screen; the error is shown through expenseCtx.saveError
    }
  }

  function cancelHandler() {
    navigation.goBack();
  }

  async function confirmHandler(expense: Omit<Expense, "id">) {
    try {
      if (isEditing) {
        await expenseCtx.updateExpense(expenseId, expense);
      } else {
        await expenseCtx.addExpense(expense);
      }
      navigation.goBack();
    } catch {
      // stay on the screen; the error is shown through expenseCtx.saveError
    }
  }

  return (
    <View style={styles.container}>
      <ExpenseForm
        submitButtonLabel={isEditing ? "Update" : "Add"}
        onCancel={cancelHandler}
        onSubmit={(expense) => confirmHandler(expense)}
        initialExpense={selectedExpense}
      />

      {isEditing && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="trash"
            color={GlobalStyles.colors.error500}
            size={36}
            onPress={deleteExpenseHandler}
          />
        </View>
      )}

      {expenseCtx.isSaving && (
        <View style={styles.overlay}>
          <LoadingOverlay />
        </View>
      )}

      {/* Rendered on top (not instead of the form) so typed values are kept */}
      {!!expenseCtx.saveError && !expenseCtx.isSaving && (
        <View style={styles.overlay}>
          <ErrorOverlay
            message={expenseCtx.saveError}
            onConfirm={expenseCtx.clearSaveError}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary800,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
  },

  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
});
