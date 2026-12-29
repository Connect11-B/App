import { COLORS } from "@shared/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export function RentalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.container}>
        <Text>로그인 성공</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignContent: "center",
    justifyContent: "center",
    fontSize: 24,
    backgroundColor: COLORS.palette.backgroundSecondary,
  },
});
