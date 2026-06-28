import { createContext, useReducer } from "react";

// Dummy data so the app has something to display right away.
// In a real app this would come from an API or a database.
const DUMMY_EXPENSES = [
  {
    id: "e1",
    description: "A pair of shoes",
    amount: 59.99,
    date: new Date("2021-12-19"),
  },
  {
    id: "e2",
    description: "A pair of trousers",
    amount: 89.29,
    date: new Date("2022-01-05"),
  },
  {
    id: "e3",
    description: "Some bananas",
    amount: 5.99,
    date: new Date("2021-12-01"),
  },
  {
    id: "e4",
    description: "A book",
    amount: 14.99,
    date: new Date("2022-02-19"),
  },
  {
    id: "e5",
    description: "Another book",
    amount: 18.59,
    date: new Date("2022-02-18"),
  },
  {
    id: "e6",
    description: "A pair of trousers",
    amount: 89.29,
    date: new Date("2022-01-05"),
  },
  {
    id: "e7",
    description: "Some bananas",
    amount: 5.99,
    date: new Date("2021-12-01"),
  },
  {
    id: "e8",
    description: "A book",
    amount: 14.99,
    date: new Date("2022-02-19"),
  },
  {
    id: "e9",
    description: "Another book",
    amount: 18.59,
    date: new Date("2022-02-18"),
  },
];

// createContext sets the "shape" of the data this context will share.
// These default values are just placeholders for editor autocomplete —
// the real values come from ExpensesContextProvider below.
export const ExpensesContext = createContext({
  expenses: [],
  addExpense: ({ description, amount, date }) => {},
  deleteExpense: (id) => {},
  updateExpense: (id, { description, amount, date }) => {},
});

// The reducer handles all state changes for expenses.
// It receives the current state and an action, and returns the new state.
// Using useReducer (instead of useState) is better when you have multiple
// related state operations like ADD, UPDATE, DELETE.
function expensesReducer(state, action) {
  switch (action.type) {
    case "ADD":
      // Generate a unique id from the current timestamp + a random number
      const id = new Date().toString() + Math.random().toString();
      // Spread action.payload (the new expense data) and add the generated id
      // Prepend to the array so newest expenses appear at the top
      return [{ ...action.payload, id: id }, ...state];

    case "UPDATE":
      // Find the index of the expense we want to update
      const updatableExpenseIndex = state.findIndex(
        (expense) => expense.id === action.payload.id,
      );
      const updatableExpense = state[updatableExpenseIndex];
      // Merge the existing expense with the new data (spread keeps old fields)
      const updatedItem = { ...updatableExpense, ...action.payload.data };
      const updatedExpenses = [...state];
      updatedExpenses[updatableExpenseIndex] = updatedItem;
      return updatedExpenses;

    case "DELETE":
      // Return a new array without the expense matching the given id
      return state.filter((expense) => expense.id !== action.payload);

    default:
      return state;
  }
}

// ExpensesContextProvider wraps the whole app (in App.js).
// Any child component can then call useContext(ExpensesContext)
// to read expenses or call addExpense/deleteExpense/updateExpense.
function ExpensesContextProvider({ children }) {
  // useReducer is like useState but for more complex state logic.
  // expensesState = the current array of expenses
  // dispatch = the function we call to trigger a state change
  const [expensesState, dispatch] = useReducer(expensesReducer, DUMMY_EXPENSES);

  function addExpense(expenseData) {
    dispatch({ type: "ADD", payload: expenseData });
  }

  function deleteExpense(id) {
    dispatch({ type: "DELETE", payload: id });
  }

  function updateExpense(id, expenseData) {
    dispatch({ type: "UPDATE", payload: { id: id, data: expenseData } });
  }

  // value is what all child components receive when they call useContext()
  const value = {
    expenses: expensesState,
    addExpense: addExpense,
    deleteExpense: deleteExpense,
    updateExpense: updateExpense,
  };

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}

export default ExpensesContextProvider;
