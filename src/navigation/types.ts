import { NavigatorScreenParams } from "@react-navigation/native";

export type RootStackParamList = {
  Login: undefined;
  ExpenseOverview: NavigatorScreenParams<BottomTabsParamList>;
  ManageExpense: { expenseId: string } | undefined;
};

export type BottomTabsParamList = {
  RecentExpenses: undefined;
  AllExpenses: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList, BottomTabsParamList { }
  }
}
