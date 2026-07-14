import { colors } from "@/src/styles/global";
import {
    Poppins_500Medium,
    Poppins_700Bold,
    useFonts,
} from "@expo-google-fonts/poppins";
import { Ionicons } from "@expo/vector-icons";
import type { JSX } from "react";
import {
    FlatList,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

type DropdownProps = {
  label: string;
  value: string;
  options: { label: string; flag: string; dialCode: string }[];
  onSelect: (option: { label: string; flag: string; dialCode: string }) => void;
  renderOption?: (option: {
    label: string;
    flag: string;
    dialCode: string;
  }) => JSX.Element;
  visible: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export default function Dropdown({
  label,
  value,
  options,
  onSelect,
  renderOption,
  visible,
  onOpen,
  onClose,
}: DropdownProps) {
  const [fontsLoaded] = useFonts({
    Poppins_500Medium,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      <Pressable onPress={onOpen} style={styles.selectBox}>
        <Text style={styles.selectText}>{value}</Text>
        <Ionicons name="chevron-down" size={20} color="#555" />
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <Pressable style={styles.modalBackdrop} onPress={onClose}>
          <Pressable style={styles.dropdownCard} onPress={() => {}}>
            <Text style={styles.dropdownTitle}>{label}</Text>
            <FlatList
              data={options}
              keyExtractor={(item) =>
                typeof item === "string" ? item : item.label
              }
              renderItem={({ item }) => {
                const optionLabel =
                  typeof item === "string" ? item : item.label;
                const isSelected = optionLabel === value;
                return (
                  <Pressable
                    style={[
                      styles.dropdownOption,
                      isSelected && styles.dropdownOptionSelected,
                    ]}
                    onPress={() => {
                      onSelect(item);
                      onClose();
                    }}
                  >
                    {renderOption ? (
                      renderOption(item)
                    ) : (
                      <Text
                        style={[
                          styles.dropdownOptionText,
                          isSelected && styles.dropdownOptionTextSelected,
                        ]}
                      >
                        {optionLabel}
                      </Text>
                    )}
                    {isSelected && (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={colors.primary}
                      />
                    )}
                  </Pressable>
                );
              }}
              ItemSeparatorComponent={() => (
                <View style={styles.dropdownSeparator} />
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  selectBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#eef4f9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e3eaf3",
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  selectText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 15,
    color: colors.text,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  dropdownCard: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    maxHeight: "60%",
  },
  dropdownTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 16,
    color: colors.text,
    marginBottom: 12,
  },
  dropdownOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },
  dropdownOptionSelected: {
    backgroundColor: "#f5f9fd",
  },
  dropdownOptionText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 15,
    color: colors.text,
  },
  dropdownOptionTextSelected: {
    color: colors.primary,
    fontFamily: "Poppins_700Bold",
  },
  dropdownSeparator: {
    height: 1,
    backgroundColor: "#eef1f5",
  },
});
