import { StyleSheet, Text, TextInput, View } from "react-native";
import { GlobalStyles } from "../../constants/styles";

// Reusable labeled text input used by ExpenseForm.
// Props:
//   label           — the text shown above the input
//   invalid         — when true, highlights the label and input in red
//   style           — optional extra styles for the outer container
//   textInputConfig — any props you want forwarded to <TextInput> (value, onChangeText, etc.)
function Input({ label, invalid, style, textInputConfig }) {
  const inputStyles = [styles.input];

  // Multiline inputs need extra height so the user can see what they typed
  if (textInputConfig && textInputConfig.multiline) {
    inputStyles.push(styles.inputMultiline);
  }

  // If the field is invalid, switch to the red background style
  if (invalid) {
    inputStyles.push(styles.invalidInput);
  }

  return (
    <View style={[styles.inputContainer, style]}>
      <Text style={[styles.label, invalid && styles.invalidLabel]}>
        {label}
      </Text>
      {/* Spread textInputConfig so the parent can pass any TextInput props */}
      <TextInput style={inputStyles} {...textInputConfig} />
    </View>
  );
}

export default Input;

const styles = StyleSheet.create({
  inputContainer: {
    marginHorizontal: 4,
    marginVertical: 8,
  },
  label: {
    fontSize: 12,
    color: GlobalStyles.colors.primary100,
    marginBottom: 4,
  },
  input: {
    backgroundColor: GlobalStyles.colors.primary100,
    color: GlobalStyles.colors.primary700,
    padding: 6,
    borderRadius: 6,
    fontSize: 18,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: "top", // keeps the cursor at the top on Android
  },
  invalidLabel: {
    color: GlobalStyles.colors.error500,
  },
  invalidInput: {
    backgroundColor: GlobalStyles.colors.error50,
  },
});
