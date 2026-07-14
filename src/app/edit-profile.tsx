import {
  Poppins_500Medium,
  Poppins_700Bold,
  useFonts,
} from "@expo-google-fonts/poppins";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Dropdown from "../components/profile/Dropdown";
import { colors } from "../styles/global";

const COUNTRIES = [
  {
    label: "United States",
    flag: "https://flagcdn.com/16x12/us.png",
    dialCode: "+1",
  },
  {
    label: "United Kingdom",
    flag: "https://flagcdn.com/16x12/gb.png",
    dialCode: "+44",
  },
  {
    label: "Canada",
    flag: "https://flagcdn.com/16x12/ca.png",
    dialCode: "+1",
  },
  {
    label: "Australia",
    flag: "https://flagcdn.com/16x12/au.png",
    dialCode: "+61",
  },
];

const GENDERS = [
  { label: "Female", flag: "", dialCode: "" },
  { label: "Male", flag: "", dialCode: "" },
  { label: "Non-binary", flag: "", dialCode: "" },
  { label: "Prefer not to say", flag: "", dialCode: "" },
];

export default function EditProfile() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Poppins_500Medium,
    Poppins_700Bold,
  });

  const [fullName, setFullName] = useState("Puerto Rico");
  const [nickname, setNickname] = useState("puerto_rico");
  const [email, setEmail] = useState("youremail@domain.com");
  const [phone, setPhone] = useState("123-456-7890");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [gender, setGender] = useState(GENDERS[0]);
  const [address, setAddress] = useState("45 New Avenue, New York");

  const [countryPickerVisible, setCountryPickerVisible] = useState(false);
  const [genderPickerVisible, setGenderPickerVisible] = useState(false);

  if (!fontsLoaded) return null;

  const handleSubmit = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert(
        "Required fields",
        "Please enter both your full name and email.",
      );
      return;
    }
    Alert.alert("Profile updated", "Your profile details have been saved.", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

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
        <Text style={styles.headerTitle}>Edit profile</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full name"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nick name</Text>
          <TextInput
            style={styles.input}
            value={nickname}
            onChangeText={setNickname}
            placeholder="Nick name"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.rowFields}>
          <View style={[styles.field, styles.halfField]}>
            <Text style={styles.label}>Country</Text>
            <Dropdown
              label="Choose a country"
              value={country.label}
              options={COUNTRIES}
              onSelect={setCountry}
              visible={countryPickerVisible}
              onOpen={() => setCountryPickerVisible(true)}
              onClose={() => setCountryPickerVisible(false)}
              renderOption={(item: any) => (
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
                >
                  <Image source={{ uri: item.flag }} style={styles.flagImage} />
                  <Text style={styles.dropdownOptionText}>{item.label}</Text>
                </View>
              )}
            />
          </View>

          <View style={[styles.field, styles.halfField]}>
            <Text style={styles.label}>Gender</Text>
            <Dropdown
              label="Select gender"
              value={gender.label}
              options={GENDERS}
              onSelect={setGender}
              visible={genderPickerVisible}
              onOpen={() => setGenderPickerVisible(true)}
              onClose={() => setGenderPickerVisible(false)}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.flagBox}>
              <Image source={{ uri: country.flag }} style={styles.flagImage} />
              <Text style={styles.dialCode}>{country.dialCode}</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={setPhone}
              placeholder="123-456-7890"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Address"
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <Pressable onPress={handleSubmit} style={styles.submitButton}>
        <Text style={styles.submitText}>SUBMIT</Text>
      </Pressable>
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
  form: {
    gap: 20,
  },
  field: {
    gap: 8,
  },
  label: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: "#888",
  },
  input: {
    backgroundColor: "#eef4f9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e3eaf3",
    paddingHorizontal: 16,
    paddingVertical: 18,
    fontFamily: "Poppins_500Medium",
    fontSize: 15,
    color: colors.text,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eef4f9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e3eaf3",
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  flagBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginRight: 10,
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: "#dde6ef",
  },
  flagImage: {
    width: 24,
    height: 16,
  },
  flagEmoji: {
    fontSize: 20,
  },
  dialCode: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: colors.text,
  },
  phoneInput: {
    flex: 1,
    fontFamily: "Poppins_500Medium",
    fontSize: 15,
    color: colors.text,
    paddingVertical: 14,
  },
  rowFields: {
    flexDirection: "row",
    gap: 16,
  },
  halfField: {
    flex: 1,
  },

  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 32,
  },
  submitText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 16,
    color: colors.white,
    letterSpacing: 2,
  },
  dropdownOptionText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 15,
    color: colors.text,
  },
});
