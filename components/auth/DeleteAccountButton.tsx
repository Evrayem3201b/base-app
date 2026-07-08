// components/auth/DeleteAccountButton.tsx
import React, { useState } from "react";
import { TouchableOpacity, Text, Alert, StyleSheet, TextInput, Modal, View } from "react-native";
import { authClient } from "@/lib/auth/auth-client";

export default function DeleteAccountButton() {
  const [modalVisible, setModalVisible] = useState(false);
  const [password, setPassword] = useState("");

  function confirmDelete() {
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account and all associated data. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Continue", style: "destructive", onPress: () => setModalVisible(true) },
      ]
    );
  }

  async function handleDelete() {
    
      const result = await authClient.deleteUser({ password });
  console.log("RAW DELETE RESULT:", JSON.stringify(result, null, 2));

  if (result.error) {
    Alert.alert("Error", result.error.message ?? "Could not delete account.");
    return;
  }
      setModalVisible(false);
      // session clears automatically; root layout redirects to (auth)
    
  }

  return (
    <>
      <TouchableOpacity style={styles.button} onPress={confirmDelete}>
        <Text style={styles.text}>Delete Account</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>Confirm your password</Text>
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.confirmButton} onPress={handleDelete}>
              <Text style={styles.confirmText}>Delete Permanently</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10, backgroundColor: "#FF3B30" },
  text: { color: "#fff", fontWeight: "600" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 24 },
  modal: { backgroundColor: "#fff", borderRadius: 14, padding: 20, gap: 12 },
  title: { fontSize: 17, fontWeight: "600" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10 },
  confirmButton: { backgroundColor: "#FF3B30", padding: 12, borderRadius: 8, alignItems: "center" },
  confirmText: { color: "#fff", fontWeight: "600" },
  cancelText: { textAlign: "center", color: "#666", padding: 8 },
});