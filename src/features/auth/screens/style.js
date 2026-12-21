import {
  FONT_WEIGHT,
  PALETTE,
  SEMANTIC,
  SIZES,
  SPACING,
  TYPOGRAPHY,
} from "@shared/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PALETTE.background,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.lg,
    paddingHorizontal: 46,
    gap: SPACING.lg,
  },
  header: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    minHeight: 170,
  },
  logo: {
    width: 216,
    height: 64,
    resizeMode: "contain",
  },
  tagline: {
    ...TYPOGRAPHY.body2,
    color: PALETTE.textSecondary,
  },
  screen: {
    flexGrow: 1,
    width: "100%",
    maxWidth: SIZES.maxWidth,
    gap: SPACING.lg,
  },
  fields: {
    gap: SPACING.xxl,
    paddingHorizontal: 20,
  },
  field: {
    marginBottom: 0,
  },
  footer: {
    flexGrow: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    gap: SPACING.xs,
  },
  submitButton: {
    flex: 0,
    minHeight: SIZES.buttonHeight,
  },
  navigationRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  hint: {
    ...TYPOGRAPHY.caption,
    color: PALETTE.textSecondary,
  },
  caption: {
    ...TYPOGRAPHY.caption,
    fontWeight: FONT_WEIGHT.semiBold,
    color: PALETTE.textBrand,
  },
  navigationLink: {
    ...TYPOGRAPHY.caption,
    fontWeight: FONT_WEIGHT.semiBold,
    color: PALETTE.brand[800],
  },
});

export const signupStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: SPACING.sm,
  },
  rowField: {
    flex: 1,
    minWidth: 0,
  },
  countdown: {
    position: "absolute",
    top: "100%",
    alignSelf: "center",
    ...TYPOGRAPHY.caption,
    color: PALETTE.textSecondary,
  },
  message: {
    ...TYPOGRAPHY.body2,
    color: SEMANTIC.errorDark,
    marginTop: 12,
  },
  verifiedText: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.body2,
    color: SEMANTIC.successDark,
  },
});
