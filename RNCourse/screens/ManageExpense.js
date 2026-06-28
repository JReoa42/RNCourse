import { useContext, useLayoutEffect } from "react";
import { StyleSheet, View } from "react-native";

import ExpenseForm from "../components/ManageExpenses/ExpenseForm";
import IconButton from "../components/UI/IconButton";
import { GlobalStyles } from "../constants/styles";
import { ExpensesContext } from "../store/expenses-context";

// ManageExpense handles both adding a NEW expense and EDITING an existing one.
// It knows which mode it's in by checking whether a route param was passed.
function ManageExpense({ route, navigation }) {
  const expensesCtx = useContext(ExpensesContext);

  // route.params?.expenseId is set when navigating here from an ExpenseItem press
  // The ?. (optional chaining) means: if params is undefined, don't crash — just return undefined
  const editedExpenseId = route.params?.expenseId;

  // !! converts a value to boolean: if editedExpenseId is a string → true, if undefined → false
  const isEditing = !!editedExpenseId;

  // If we're editing, find the full expense object so we can pre-fill the form
  const selectedExpense = expensesCtx.expenses.find(
    (expense) => expense.id === editedExpenseId,
  );

  // useLayoutEffect runs before the screen paints — sets the header title
  // without a visible flash of the wrong title
  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [navigation, isEditing]);

  function deleteExpenseHandler() {
    expensesCtx.deleteExpense(editedExpenseId);
    navigation.goBack(); // close the modal after deleting
  }

  function cancelHandler() {
    navigation.goBack(); // close without saving
  }

  // Called by ExpenseForm when the user taps Add / Update
  function confirmHandler(expenseData) {
    if (isEditing) {
      expensesCtx.updateExpense(editedExpenseId, expenseData);
    } else {
      expensesCtx.addExpense(expenseData);
    }
    navigation.goBack(); // close the modal after saving
  }

  return (
    <View style={styles.container}>
      {/* ExpenseForm handles all three inputs and validation */}
      <ExpenseForm
        submitButtonLabel={isEditing ? "Update" : "Add"}
        onSubmit={confirmHandler}
        onCancel={cancelHandler}
        defaultValues={selectedExpense} // undefined when adding, expense object when editing
      />
      {/* Only show the delete button when editing an existing expense */}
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
    </View>
  );
}

export default ManageExpense;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary800,
  },
  deleteContainer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 2,
    borderTopColor: GlobalStyles.colors.primary200,
    alignItems: "center",
  },
});
