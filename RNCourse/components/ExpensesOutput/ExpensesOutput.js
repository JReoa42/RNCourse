import { StyleSheet, Text, View } from "react-native";
import { GlobalStyles } from "../../constants/styles";
import ExpensesList from "./ExpensesList";
import ExpensesSummary from "./ExpensesSummary";

// ExpensesOutput is the main container for displaying expenses.
// It's used by both RecentExpenses and AllExpenses screens.
// Props:
//   expenses       — the array of expense objects to display
//   expensesPeriod — label shown in the summary row (e.g. "Last 7 Days")
//   fallbackText   — message to show when the list is empty
function ExpensesOutput({ expenses, expensesPeriod, fallbackText }) {
  // Default to showing the fallback message
  let content = <Text style={styles.infoText}>{fallbackText}</Text>;

  // If there are expenses, render the list instead
  if (expenses.length > 0) {
    content = <ExpensesList expenses={expenses} />;
  }

  return (
    <View style={styles.container}>
      {/* Summary bar at the top shows the period label and total amount */}
      <ExpensesSummary expenses={expenses} periodName={expensesPeriod} />
      {content}
    </View>
  );
}

export default ExpensesOutput;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 0,
    backgroundColor: GlobalStyles.colors.primary700,
  },
  infoText: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginTop: 32,
  },
});
