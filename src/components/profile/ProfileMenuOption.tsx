import { Poppins_500Medium, useFonts } from "@expo-google-fonts/poppins";
import {
  AntDesign,
  Feather,
  FontAwesome6,
  Fontisto,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../styles/global";

type IconLib =
  | "Ionicons"
  | "MaterialIcons"
  | "FontAwesome6"
  | "Fontisto"
  | "AntDesign"
  | "Feather";

interface ProfileMenuOptionProps {
  iconName: string;
  iconFamily: IconLib;
  label: string;
  rightText?: string;
  rightColor?: string;
  onPress?: () => void;
}

const iconBgMap: Record<string, string> = {
  notifications: "#f4e9d8",
  alarm: "#f4e9d8",
  language: "#f4e9d8",
  shield: "#e6e6e6",
};

export const ProfileMenuOption = ({
  iconName,
  iconFamily,
  label,
  rightText,
  rightColor = colors.primary,
  onPress,
}: ProfileMenuOptionProps) => {
  const iconBg = iconBgMap[iconName] || "#e6e6e6";

  const [fontsLoaded] = useFonts({
    Poppins_500Medium,
  });

  if (!fontsLoaded) {
    return null; // or a loading indicator
  }

  const IconComponent =
    iconFamily === "Ionicons"
      ? Ionicons
      : iconFamily === "MaterialIcons"
        ? MaterialIcons
        : iconFamily === "FontAwesome6"
          ? FontAwesome6
          : iconFamily === "AntDesign"
            ? AntDesign
            : iconFamily === "Feather"
              ? Feather
              : Fontisto;

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={[styles.iconBox]}>
        <IconComponent name={iconName as any} size={24} color={colors.text} />
      </View>
      <Text style={styles.label}>{label}</Text>
      {rightText && (
        <Text style={[styles.rightText, { color: rightColor }]}>
          {rightText}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 0,
  },
  label: {
    flex: 1,
    fontSize: 18,
    color: colors.text,
    fontWeight: "400",
  },
  rightText: {
    fontSize: 18,
    fontWeight: "400",
  },
});
