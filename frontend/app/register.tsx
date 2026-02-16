import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Modal,
    Alert,
  } from "react-native";
  import { Stack, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  import { useState } from "react";
  import * as ImagePicker from "expo-image-picker";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
    text: "#0B2C4D",
  };
  
  const ROLES = [
    "Buyer",
    "Real Estate Agent",
    "Contractor",
    "Surveyor",
    "Store Owner",
  ];
  
  export default function RegisterPage() {
    const router = useRouter();
  
    const [role, setRole] = useState("Buyer");
    const [showRoleMenu, setShowRoleMenu] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
  
    const [idImage, setIdImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
    const [licenseImage, setLicenseImage] =
      useState<ImagePicker.ImagePickerAsset | null>(null);
  
    /* ================= IMAGE PICKER ================= */
  
    const pickImage = async (type: "id" | "license") => {
      Alert.alert("Upload File", "Choose an option", [
        {
          text: "Camera",
          onPress: async () => {
            const permission = await ImagePicker.requestCameraPermissionsAsync();
            if (!permission.granted) return;
  
            const result = await ImagePicker.launchCameraAsync({
              quality: 0.8,
              allowsEditing: true,
            });
  
            if (!result.canceled) {
              type === "id"
                ? setIdImage(result.assets[0])
                : setLicenseImage(result.assets[0]);
            }
          },
        },
        {
          text: "Photo Library",
          onPress: async () => {
            const permission =
              await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!permission.granted) return;
  
            const result = await ImagePicker.launchImageLibraryAsync({
              quality: 0.8,
              allowsEditing: true,
            });
  
            if (!result.canceled) {
              type === "id"
                ? setIdImage(result.assets[0])
                : setLicenseImage(result.assets[0]);
            }
          },
        },
        { text: "Cancel", style: "cancel" },
      ]);
    };
  
    /* ================= FIELDS ================= */
  
    const renderPasswordFields = () => (
      <>
        <View style={styles.passwordRow}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor={COLORS.muted}
            secureTextEntry={!passwordVisible}
          />
          <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
            <Ionicons
              name={passwordVisible ? "eye-off" : "eye"}
              size={22}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>
  
        <View style={styles.passwordRow}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Re-enter Password"
            placeholderTextColor={COLORS.muted}
            secureTextEntry={!passwordVisible}
          />
        </View>
      </>
    );
  
    const renderUploadSection = () => (
      <>
        <Text style={styles.uploadTitle}>Verification Documents</Text>
  
        {/* UPLOAD ID */}
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => pickImage("id")}
        >
          <Ionicons name="id-card" size={22} color={COLORS.primary} />
          <Text style={styles.uploadText}>
            {idImage ? "ID Selected ✔" : "Upload Government ID"}
          </Text>
        </TouchableOpacity>
  
        {/* UPLOAD LICENSE */}
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => pickImage("license")}
        >
          <Ionicons name="document-text" size={22} color={COLORS.primary} />
          <Text style={styles.uploadText}>
            {licenseImage ? "License Selected ✔" : "Upload Professional License"}
          </Text>
        </TouchableOpacity>
      </>
    );
  
    const renderRoleFields = () => {
      if (role === "Buyer") {
        return (
          <>
            <TextInput style={styles.input} placeholder="First Name" />
            <TextInput style={styles.input} placeholder="Last Name" />
            <TextInput style={styles.input} placeholder="Email" />
            <TextInput style={styles.input} placeholder="Phone Number" />
            <TextInput style={styles.input} placeholder="Date of Birth" />
            {renderPasswordFields()}
          </>
        );
      }
  
      return (
        <>
          <TextInput style={styles.input} placeholder="First Name" />
          <TextInput style={styles.input} placeholder="Last Name" />
          <TextInput style={styles.input} placeholder="Email" />
          <TextInput style={styles.input} placeholder="Phone Number" />
          <TextInput style={styles.input} placeholder="Date of Birth" />
          <TextInput style={styles.input} placeholder="Address" />
          <TextInput style={styles.input} placeholder="License Number" />
          {renderUploadSection()}
          {renderPasswordFields()}
        </>
      );
    };
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
  
        {/* BANNER */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
            <View style={{ width: 24 }} />
          </View>
        </View>
  
        {/* MENU BAR */}
        <View style={styles.menuBar}>
          {["Properties", "Stores", "Contractors", "Surveyors", "Agents"].map(
            (item) => (
              <Text key={item} style={styles.menuText}>{item}</Text>
            )
          )}
        </View>
  
        <ScrollView>
          <View style={styles.formWrapper}>
            <Text style={styles.formTitle}>Register As</Text>
  
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => setShowRoleMenu(true)}
            >
              <Text style={styles.dropdownText}>{role}</Text>
              <Ionicons name="chevron-down" size={22} color={COLORS.primary} />
            </TouchableOpacity>
  
            {renderRoleFields()}
  
            <TouchableOpacity style={styles.registerButton}>
              <Text style={styles.registerText}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
  
        {/* ROLE MODAL */}
        <Modal transparent visible={showRoleMenu} animationType="fade">
          <TouchableOpacity
            style={styles.modalOverlay}
            onPress={() => setShowRoleMenu(false)}
          >
            <View style={styles.modalBox}>
              {ROLES.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.modalItem}
                  onPress={() => {
                    setRole(item);
                    setShowRoleMenu(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </>
    );
  }
  
  /* ================= STYLES (UNCHANGED) ================= */
  
  const styles = StyleSheet.create({
    banner: { backgroundColor: COLORS.primary, paddingTop: 60, paddingBottom: 16 },
    bannerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      alignItems: "center",
    },
    bannerTitle: { color: COLORS.white, fontSize: 18, fontWeight: "700" },
    menuBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: 10,
      backgroundColor: COLORS.white,
    },
    menuText: { color: COLORS.primary, fontWeight: "700" },
    formWrapper: {
      margin: 16,
      backgroundColor: COLORS.white,
      borderRadius: 14,
      padding: 16,
    },
    formTitle: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
    dropdownButton: {
      flexDirection: "row",
      justifyContent: "space-between",
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      borderRadius: 12,
      padding: 14,
      backgroundColor: COLORS.light,
      marginBottom: 12,
    },
    dropdownText: { fontWeight: "700", color: COLORS.text },
    input: {
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      borderRadius: 12,
      padding: 14,
      marginBottom: 12,
      color: COLORS.text,
    },
    uploadTitle: { fontWeight: "700", color: COLORS.primary, marginBottom: 6 },
    uploadBox: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      borderRadius: 12,
      padding: 14,
      marginBottom: 12,
      backgroundColor: COLORS.light,
    },
    uploadText: { marginLeft: 10, fontWeight: "600", color: COLORS.text },
    passwordRow: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      borderRadius: 12,
      paddingHorizontal: 14,
      marginBottom: 12,
    },
    passwordInput: { flex: 1, paddingVertical: 14 },
    registerButton: {
      backgroundColor: COLORS.primary,
      paddingVertical: 14,
      borderRadius: 14,
    },
    registerText: {
      color: COLORS.white,
      textAlign: "center",
      fontWeight: "700",
      fontSize: 16,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "center",
      paddingHorizontal: 24,
    },
    modalBox: { backgroundColor: COLORS.white, borderRadius: 14 },
    modalItem: { padding: 16 },
    modalItemText: { fontWeight: "700", color: COLORS.primary },
  });
  