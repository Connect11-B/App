import { PALETTE, TYPOGRAPHY } from "@shared/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export const createPlaceholderScreen = title => {
  const PlaceholderScreen = () => (
    <View style={styles.placeholderContainer}>
      <Text style={[TYPOGRAPHY.body1, styles.placeholderText]}>{title}</Text>
    </View>
  );

  return PlaceholderScreen;
};

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: PALETTE.background,
  },
  placeholderText: {
    color: PALETTE.textSecondary,
  },
});
