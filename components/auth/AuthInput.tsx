import React from "react";
import { Text, TextInput, View, StyleSheet, TextInputProps } from "react-native";

interface AuthInputProps extends TextInputProps {
  label: string;
  isFocused: boolean;
  onFocus: () => void;
  onBlur: () => void;
  colors: any;
  isDarkMode: boolean;
}

export default function AuthInput({
  label,
  isFocused,
  onFocus,
  onBlur,
  colors,
  isDarkMode,
  ...inputProps
}: AuthInputProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: colors.secondaryText }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            color: colors.text,
            borderColor: isFocused ? colors.inputFocus : colors.inputBorder,
          },
        ]}
        placeholderTextColor={isDarkMode ? "#48484A" : "#AEAEB2"}
        onFocus={onFocus}
        onBlur={onBlur}
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: {
    fontSize: 13,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    paddingLeft: 4,
  },
  input: {
    height: 52,
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1.5,
    letterSpacing: -0.2,
  },
});