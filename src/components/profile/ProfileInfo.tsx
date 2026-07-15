import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../styles/global";

interface ProfileInfoProps {
  email: string;
  phone: string;
}

export const ProfileInfo = ({ email, phone }: ProfileInfoProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.infoText}>
        {email} | {phone}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 6,
    marginBottom: 26,
  },
  infoText: {
    fontSize: 15,
    color: colors.profileTextSecondary,
    fontFamily: "Poppins_500Medium",
  },
});
