import { Expense } from "@/features/expenses/types/Expense";
import { StyleSheet, Text, View } from "react-native";
import { GlobalStyles } from "@/constants/styles";

type ExpensesSummaryProps = {
  expenses: Expense[];
  period: string;
};

export default function ExpensesSummary({
  expenses,
  period,
}: ExpensesSummaryProps) {
  const expensesSum = expenses.reduce(
    (sum, current) => current.amount + sum,
    0,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.period}>{period}</Text>
      <Text style={styles.sum}>${expensesSum.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    marginTop: 16,
    backgroundColor: GlobalStyles.colors.primary50,
    borderRadius: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  period: {
    fontSize: 12,
    color: GlobalStyles.colors.primary400,
  },
  sum: {
    fontSize: 16,
    fontWeight: "bold",
    color: GlobalStyles.colors.primary500,
  },
});
