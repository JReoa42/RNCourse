import { View, Text, StyleSheet } from "react-native";
import { GlobalStyles } from "../../constants/styles";

// ExpensesSummary shows the period label and a running total at the top of the list.
// Props:
//   expenses   — array of expense objects (used to calculate the total)
//   periodName — label like "Last 7 Days" or "Total"
function ExpensesSummary({ expenses, periodName }) {
  // reduce() loops through all expenses and adds up their amounts.
  // sum starts at 0, then each iteration adds the next expense's amount.
  const expensesSum = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.period}>{periodName}</Text>
      {/* toFixed(2) formats the number to always show 2 decimal places, e.g. 5.99 */}
      <Text style={styles.sum}>${expensesSum.toFixed(2)}</Text>
    </View>
  );
}

export default ExpensesSummary;

const styles = StyleSheet.create({
  container: {
    padding: 8,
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
