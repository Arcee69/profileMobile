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
  Text,
  View,
} from "react-native";
import { colors } from "../styles/global";

type LanguageOption = {
  id: string;
  label: string;
};

const SUGGESTED_LANGUAGES: LanguageOption[] = [
  { id: "en-US", label: "English (US)" },
  { id: "en-UK", label: "English (UK)" },
];

const OTHER_LANGUAGES: LanguageOption[] = [
  { id: "zh", label: "Mandarin" },
  { id: "hi", label: "Hindi" },
  { id: "es", label: "Spanish" },
  { id: "fr", label: "French" },
  { id: "ar", label: "Arabic" },
  { id: "ru", label: "Russian" },
  { id: "id", label: "Indonesia" },
  { id: "vi", label: "Vietnamese" },
];

function RadioButton({ selected }: { selected: boolean }) {
  return (
    <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
      {selected ? <View style={styles.radioInner} /> : null}
    </View>
  );
}

function LanguageRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Text style={styles.rowLabel}>{label}</Text>
      <RadioButton selected={selected} />
    </Pressable>
  );
}

export default function Language() {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState("en-UK");

  const [fontsLoaded] = useFonts({
    Poppins_500Medium,
    Poppins_700Bold,
    Poppins_600SemiBold,
  });

  if (!fontsLoaded) return null;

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
        <Text style={styles.headerTitle}>Language</Text>
        <View style={styles.headerSpacer} />
      </View>

      <Text style={styles.sectionTitle}>Suggested</Text>
      <View>
        {SUGGESTED_LANGUAGES.map((lang) => (
          <LanguageRow
            key={lang.id}
            label={lang.label}
            selected={selectedLanguage === lang.id}
            onPress={() => setSelectedLanguage(lang.id)}
          />
        ))}
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>Others</Text>
      <View>
        {OTHER_LANGUAGES.map((lang) => (
          <LanguageRow
            key={lang.id}
            label={lang.label}
            selected={selectedLanguage === lang.id}
            onPress={() => setSelectedLanguage(lang.id)}
          />
        ))}
      </View>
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
    fontFamily: "Poppins_700Bold",
    fontSize: 17,
    color: colors.text,
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#E7E9EC",
    marginVertical: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  rowPressed: {
    opacity: 0.6,
  },
  rowLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 16,
    color: colors.text,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DCE7FC",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterSelected: {
    backgroundColor: "#1F6EF9",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.white,
  },
});
