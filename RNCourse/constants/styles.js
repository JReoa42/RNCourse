// Central color palette for the app.
// Importing from here keeps all colors in one place —
// if you want to change the theme, you only update this file.
export const GlobalStyles = {
  colors: {
    primary50: "#e4d9fd",   // very light purple — used for summary background
    primary100: "#c6affc",  // light purple — used for input backgrounds and labels
    primary200: "#a281f0",  // medium-light purple — used for flat button text
    primary400: "#5721d4",  // medium purple — used for summary period text
    primary500: "#3e04c3",  // main brand purple — used for headers, tab bar, buttons
    primary700: "#2d0689",  // dark purple — used for ExpensesOutput background
    primary800: "#200364",  // darkest purple — used for ManageExpense background
    accent500: "#f7bc0c",   // yellow/gold — active tab icon color
    error50: "#fcc4e4",     // light pink — invalid input background
    error500: "#9b095c",    // dark pink/red — error text and delete icon
    gray500: "#39324a",     // dark gray — used for shadow color
    gray700: "#221c30",     // darker gray
  },
};
