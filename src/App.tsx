import IconButton from "@/components/ui/IconButton";
import { GlobalStyles } from "@/constants/styles";
import AllExpenses from "@/features/expenses/screens/AllExpenses";
import ManageExpense from "@/features/expenses/screens/ManageExpense";
import RecentExpenses from "@/features/expenses/screens/RecentExpenses";
import ExpensesContextProvider from "@/features/expenses/store/expenses-context";
import { BottomTabsParamList, RootStackParamList } from "@/navigation/types";
import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import Login from "./features/auth/screens/Login";
import SignUp from "./features/auth/screens/SignUp";
import AuthContextProvider from "./features/auth/store/authContext";

const Stack = createNativeStackNavigator<RootStackParamList>();
const BottomTabs = createBottomTabNavigator<BottomTabsParamList>();

function AddExpenseHeaderButton({ tintColor }: { tintColor?: string }) {
  const navigation = useNavigation();

  function goToManageExpense() {
    navigation.navigate("ManageExpense");
  }

  return (
    <IconButton
      icon="add"
      size={24}
      color={tintColor}
      onPress={goToManageExpense}
    />
  );
}

function ExpensesOverview() {
  return (
    <BottomTabs.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        headerTintColor: "white",
        tabBarStyle: { backgroundColor: GlobalStyles.colors.primary500 },
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
        headerRight: ({ tintColor }) => (
          <AddExpenseHeaderButton tintColor={tintColor} />
        ),
      }}
    >
      <BottomTabs.Screen
        name="RecentExpenses"
        component={RecentExpenses}
        options={{
          title: "Recent Expenses",
          tabBarLabel: "Recent",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="hourglass" size={size} color={color} />
          ),
        }}
      />
      <BottomTabs.Screen
        name="AllExpenses"
        component={AllExpenses}
        options={{
          title: "All Expenses",
          tabBarLabel: "All Expenses",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
    </BottomTabs.Navigator>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <AuthContextProvider>
        <ExpensesContextProvider>
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{
                headerStyle: {
                  backgroundColor: GlobalStyles.colors.primary500,
                },
                headerTintColor: "white",
                contentStyle: {
                  backgroundColor: GlobalStyles.colors.primary500,
                },
              }}
            >
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen
                name="SignUp"
                component={SignUp}
                options={{ title: "Sign Up" }}
              />
              <Stack.Screen
                name="ExpenseOverview"
                component={ExpensesOverview}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="ManageExpense"
                component={ManageExpense}
                options={{
                  presentation: "transparentModal",
                  animation: "fade_from_bottom",
                }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </ExpensesContextProvider>
      </AuthContextProvider>
    </>
  );
}
