import { StyleSheet } from "react-native";

export const colors = {
  background: "#202020",
  border: "#979797",
  gray: "#434343",
  text: "#212121",
  white: "#ffffff",
  black: "#000000",
  lightBlack: "#1a1a1a",
  primary: "#1573fe",
  alert: "#ff5252",
  profileBg: "#eef4f9",
  profileAccent: "#c5dcf0",
  profileTextSecondary: "#666666",
  cardBorder: "#eeeeee",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
});
