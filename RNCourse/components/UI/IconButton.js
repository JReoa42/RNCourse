import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// IconButton renders a single icon that can be pressed.
// Used in the header (+ to add, trash to delete) and anywhere an icon-only button is needed.
// Props:
//   icon    — Ionicons icon name (e.g. "add", "trash", "star")
//   size    — icon size in px
//   color   — icon color
//   onPress — function called when tapped
function IconButton({ icon, size, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.buttonContainer}>
        <Ionicons name={icon} size={size} color={color} />
      </View>
    </Pressable>
  );
}

export default IconButton;

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 24,
    padding: 6,
    marginHorizontal: 8,
    marginVertical: 2,
  },
  pressed: {
    opacity: 0.75,
  },
});
