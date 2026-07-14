import { Poppins_600SemiBold, useFonts } from "@expo-google-fonts/poppins";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../../styles/global";

interface ProfileHeaderProps {
  avatarSource: any;
  name: string;
  onEditAvatar?: () => void;
}

export const ProfileHeader = ({
  avatarSource,
  name,
  onEditAvatar,
}: ProfileHeaderProps) => {
  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
  });

  if (!fontsLoaded) {
    return null; // or a loading indicator
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.bellIcon}>
          <Ionicons
            name="notifications-outline"
            size={26}
            color={colors.text}
          />
        </View>
        <View style={styles.rightIcons}>
          <Pressable style={styles.refreshIcon}>
            <Ionicons name="time-outline" size={26} color={colors.text} />
          </Pressable>
          <Pressable style={styles.dotsIcon}>
            <View style={styles.dotRow}>
              <View style={styles.dot} />
              <View style={styles.dot} />
              <View style={styles.dot} />
            </View>
          </Pressable>
        </View>
      </View>

      <View style={styles.avatarWrapper}>
        <View style={styles.avatarOuter}>
          <View style={styles.avatarInner}>
            <Image
              source={avatarSource}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
        </View>
        <Pressable style={styles.editBadge} onPress={onEditAvatar}>
          <Ionicons name="pencil" size={18} color={colors.text} />
        </Pressable>
      </View>

      <Text style={styles.name}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 60,
    // paddingBottom: 28,
  },
  topBar: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    zIndex: 10,
  },
  bellIcon: {
    padding: 4,
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  refreshIcon: {
    padding: 4,
  },
  dotsIcon: {
    padding: 4,
  },
  dotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.text,
  },
  avatarWrapper: {
    marginTop: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarOuter: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: colors.profileAccent,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarInner: {
    width: 118,
    height: 118,
    borderRadius: 59,
    overflow: "hidden",
    backgroundColor: colors.profileAccent,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 8,
    backgroundColor: colors.white,
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 3,
  },
  name: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    letterSpacing: -0.2,
    fontFamily: "Poppins_600SemiBold",
  },
});
