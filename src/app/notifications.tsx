import {
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { colors } from "../styles/global";

type ToggleKey =
  | "generalNotification"
  | "sound"
  | "vibrate"
  | "appUpdates"
  | "billReminder"
  | "promotion"
  | "discountAvailable"
  | "paymentRequest"
  | "newServiceAvailable"
  | "newTipsAvailable";

export default function Notifications() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Poppins_500Medium,
    Poppins_700Bold,
    Poppins_600SemiBold,
  });

  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    generalNotification: true,
    sound: false,
    vibrate: true,
    appUpdates: false,
    billReminder: true,
    promotion: true,
    discountAvailable: false,
    paymentRequest: false,
    newServiceAvailable: false,
    newTipsAvailable: true,
  });

  const toggleSwitch = (key: ToggleKey) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!fontsLoaded) return null;

  const renderRow = (label: string, key: ToggleKey) => (
    <View style={styles.row} key={key}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch
        value={toggles[key]}
        onValueChange={() => toggleSwitch(key)}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor={colors.white}
        ios_backgroundColor={colors.border}
      />
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.headerSpacer} />
      </View>

      <Text style={styles.sectionTitle}>Common</Text>
      {renderRow("General Notification", "generalNotification")}
      {renderRow("Sound", "sound")}
      {renderRow("Vibrate", "vibrate")}

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>System & services update</Text>
      {renderRow("App Updates", "appUpdates")}
      {renderRow("Bill Reminder", "billReminder")}
      {renderRow("Promotion", "promotion")}
      {renderRow("Discount Available", "discountAvailable")}
      {renderRow("Payment Request", "paymentRequest")}

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Others</Text>
      {renderRow("New Service Available", "newServiceAvailable")}
      {renderRow("New Tips Available", "newTipsAvailable")}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "ios" ? 60 : 50,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  headerTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 22,
    color: colors.text,
  },
  headerSpacer: {
    width: 24,
  },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 20,
    color: colors.text,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  rowLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 16,
    opacity: 0.8,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    opacity: 0.5,
    marginVertical: 16,
  },
});
