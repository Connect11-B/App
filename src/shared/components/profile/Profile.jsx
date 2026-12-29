import { Ionicons } from "@expo/vector-icons";
import { GRAY, PALETTE, RADIUS, SIZES } from "@shared/constants/theme";
import { Pressable, StyleSheet } from "react-native";

export const Profile = ({ onPressProfile }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel="프로필"
    hitSlop={8}
    onPress={onPressProfile}
    style={({ pressed }) => [styles.profileButton, onPressProfile && pressed && styles.pressed]}
  >
    <Ionicons name="person-outline" size={SIZES.iconSize.sm} color={GRAY[700]} />
  </Pressable>
);
const styles = StyleSheet.create({
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: PALETTE.border,
    backgroundColor: PALETTE.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});
