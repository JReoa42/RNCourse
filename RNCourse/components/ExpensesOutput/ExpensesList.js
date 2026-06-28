import { FlatList } from "react-native";
import ExpenseItem from "./ExpenseItem";

// renderExpenseItem is defined outside the component so it doesn't get
// recreated on every render — a small performance improvement.
function renderExpenseItem(itemData) {
  // itemData.item is the individual expense object from the array
  // Spread it so ExpenseItem receives id, description, date, amount as separate props
  return <ExpenseItem {...itemData.item} />;
}

// ExpensesList wraps FlatList to display a scrollable list of expense rows.
// FlatList is preferred over ScrollView for long lists because it only renders
// items that are currently visible on screen (lazy rendering).
function ExpensesList({ expenses }) {
  return (
    <FlatList
      data={expenses}
      renderItem={renderExpenseItem}
      keyExtractor={(item) => item.id} // unique key required for FlatList performance
    />
  );
}

export default ExpensesList;
