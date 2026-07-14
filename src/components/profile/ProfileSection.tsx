import { Pressable, StyleSheet, View } from "react-native";
import { colors } from "../../styles/global";

interface ProfileSectionProps {
  title?: string;
  children: React.ReactNode;
}

export const ProfileSection = ({ children }: ProfileSectionProps) => {
  return (
    <Pressable style={styles.card}>
      <View style={styles.body}>{children}</View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 4,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    color: colors.profileTextSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
    marginTop: 4,
  },
  body: {
    paddingVertical: 4,
  },
});
