import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import {
  ProfileHeader,
  ProfileInfo,
  ProfileMenuOption,
  ProfileSection,
} from "../../components/profile";
import { colors } from "../../styles/global";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topWave} />

      <ProfileHeader
        avatarSource={require("../../../assets/images/userImage.png")}
        name="Puerto Rico"
      />

      <ProfileInfo email="youremail@domain.com" phone="+01 234 567 89" />

      <View style={styles.cardsContainer}>
        <ProfileSection>
          <ProfileMenuOption
            iconName="profile"
            iconFamily="AntDesign"
            label="Edit profile information"
            onPress={() => router.push("/edit-profile")}
          />
          <ProfileMenuOption
            iconName="bell"
            iconFamily="Feather"
            label="Notifications"
            rightText="ON"
            onPress={() => router.push("/notifications")}
          />
          <ProfileMenuOption
            iconName="language"
            iconFamily="Ionicons"
            label="Language"
            rightText="English"
            onPress={() => router.push("/language")}
          />
        </ProfileSection>

        <ProfileSection title="Preferences">
          <ProfileMenuOption
            iconName="shield"
            iconFamily="Fontisto"
            label="Security"
          />
          <ProfileMenuOption
            iconName="heart-outline"
            iconFamily="Ionicons"
            label="Theme"
            rightText="Light mode"
          />
        </ProfileSection>

        <ProfileSection title="Support">
          <ProfileMenuOption
            iconName="people"
            iconFamily="MaterialIcons"
            label="Help & Support"
          />
          <ProfileMenuOption
            iconName="chatbubbles-outline"
            iconFamily="Ionicons"
            label="Contact us"
          />
          <ProfileMenuOption
            iconName="lock-closed-outline"
            iconFamily="Ionicons"
            label="Privacy policy"
            onPress={() => router.push("/privacy-policy")}
          />
        </ProfileSection>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: colors.profileBg,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  cardsContainer: {
    paddingHorizontal: 20,
    marginTop: -10,
    paddingBottom: 40,
  },
});
