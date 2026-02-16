import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Image,
  } from "react-native";
  import { Stack, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  import { useState } from "react";
  import { login } from "../src/services/auth";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <StatusBar barStyle="light-content" />
  
        {/* ===== HEADER BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            {/* BACK BUTTON (FIXED) */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={18} color={COLORS.white} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
  
            {/* spacer for centering */}
            <View style={{ width: 60 }} />
          </View>
        </View>
  
        {/* ===== MENU BAR ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Builders", "Surveyors", "Contact Agent"].map(
            (item) => (
              <TouchableOpacity key={item} style={styles.menuButton}>
                <Text style={styles.menuText}>{item}</Text>
              </TouchableOpacity>
            )
          )}
        </View>
  
        {/* ===== SCROLLABLE CONTENT ===== */}
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* ===== SPONSORED SECTION ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sponsored Professionals</Text>
  
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[
                {
                  name: "ABC Builders",
                  role: "Builder",
                  location: "Monrovia",
                  img: "https://images.unsplash.com/photo-1590650046871-92c887180603",
                },
                {
                  name: "GeoLand Survey",
                  role: "Surveyor",
                  location: "Paynesville",
                  img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
                },
                {
                  name: "Prime Realty",
                  role: "Agent",
                  location: "Sinkor",
                  img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
                },
              ].map((item, index) => (
                <View key={index} style={styles.sponsorCard}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.role}</Text>
                  </View>
  
                  <Image source={{ uri: item.img }} style={styles.sponsorImage} />
  
                  <View style={{ padding: 8 }}>
                    <Text style={styles.sponsorName}>{item.name}</Text>
                    <Text style={styles.sponsorLocation}>{item.location}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
  
          {/* ===== CENTERED LOGIN FORM ===== */}
          <View style={styles.centerWrap}>
            <View style={styles.formContainer}>
              <Text style={styles.formTitle}>Login</Text>
  
              <TextInput
                placeholder="Email address"
                placeholderTextColor={COLORS.muted}
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />
  
              <TextInput
                placeholder="Password"
                placeholderTextColor={COLORS.muted}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={styles.input}
              />
  
              <TouchableOpacity
                style={styles.button}
                onPress={() => login(email, password)}
              >
                <Text style={styles.buttonText}>Login</Text>
              </TouchableOpacity>
  
              <TouchableOpacity onPress={() => router.push("/register")}>
                <Text style={styles.link}>Create an account</Text>
              </TouchableOpacity>
            </View>
          </View>
  
          {/* Spacer so content never hides behind footer */}
          <View style={{ height: 120 }} />
        </ScrollView>
  
        {/* ===== STICKY FOOTER BANNER (FIXED) ===== */}
        <View style={styles.footerBanner}>
          <Text style={styles.footerText}>BUY  BUILD  SALE  HIRE</Text>
        </View>
      </>
    );
  }
  
  /* ================= STYLES ================= */
  
  const styles = StyleSheet.create({
    scroll: {
      paddingBottom: 20,
    },
  
    banner: {
      backgroundColor: COLORS.primary,
      paddingTop: 60,
      paddingBottom: 16,
    },
  
    bannerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
    },
  
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
  
    backText: {
      color: COLORS.white,
      fontSize: 14,
      fontWeight: "600",
    },
  
    bannerTitle: {
      color: COLORS.white,
      fontSize: 20,
      fontWeight: "700",
    },
  
    menuBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      backgroundColor: COLORS.white,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderColor: "#ddd",
    },
  
    menuButton: {
      paddingVertical: 6,
    },
  
    menuText: {
      color: COLORS.primary,
      fontWeight: "700",
      fontSize: 13,
    },
  
    centerWrap: {
      alignItems: "center",
      marginTop: 40,
    },
  
    formContainer: {
      width: "88%",
      backgroundColor: COLORS.white,
      padding: 20,
      borderRadius: 12,
      elevation: 4,
    },
  
    formTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: COLORS.primary,
      textAlign: "center",
      marginBottom: 16,
    },
  
    input: {
      backgroundColor: COLORS.light,
      borderRadius: 8,
      padding: 12,
      marginBottom: 12,
    },
  
    button: {
      backgroundColor: COLORS.primary,
      padding: 14,
      borderRadius: 8,
      marginTop: 6,
    },
  
    buttonText: {
      color: COLORS.white,
      fontWeight: "700",
      textAlign: "center",
    },
  
    link: {
      textAlign: "center",
      color: COLORS.primary,
      marginTop: 14,
      fontWeight: "600",
    },
  
    section: {
      marginTop: 20,
      paddingHorizontal: 16,
    },
  
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: COLORS.primary,
      marginBottom: 10,
    },
  
    sponsorCard: {
      width: 200,
      backgroundColor: COLORS.light,
      borderRadius: 10,
      marginRight: 12,
      overflow: "hidden",
    },
  
    sponsorImage: {
      height: 120,
      width: "100%",
    },
  
    sponsorName: {
      fontWeight: "700",
    },
  
    sponsorLocation: {
      fontSize: 12,
      color: COLORS.muted,
    },
  
    badge: {
      position: "absolute",
      top: 10,
      right: 10,
      backgroundColor: COLORS.primary,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
      zIndex: 10,
    },
  
    badgeText: {
      color: COLORS.white,
      fontSize: 11,
      fontWeight: "700",
    },
  
    footerBanner: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: COLORS.primary,
      paddingVertical: 22,
      alignItems: "center",
    },
  
    footerText: {
      color: COLORS.white,
      fontSize: 18,
      fontWeight: "700",
    },
  });
  