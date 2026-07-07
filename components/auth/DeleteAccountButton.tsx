import React from "react";
import { TouchableOpacity, Text, Alert, StyleSheet, Pressable } from "react-native";
import { authClient } from "@/lib/auth/auth-client";

export default function DeleteAccountButton() {
  function confirmDelete() {
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account and all associated data. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: handleDelete },
      ]
    );
  }

  async function handleDelete() {
    try {
      const { error } = await authClient.deleteUser();
      if (error) {
        Alert.alert("Error", error.message ?? "Could not delete account.");
        return;
      }
      // session clears automatically; root layout redirects to (auth)
    } catch (err) {
      console.error("Delete account failed:", err);
      Alert.alert("Error", "Could not delete account. Try again.");
    }
  }

  return (
    <Pressable style={styles.button} onPress={confirmDelete}>
      <Text style={styles.text}>Delete Account</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: "#FF3B30",
  },
  text: {
    color: "#fff",
    fontWeight: "600",
  },
});