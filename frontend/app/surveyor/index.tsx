import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
  } from "react-native";
  import { Stack, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  /* 🔒 LOCAL DATA — NO BROKEN IMPORTS */
  const SURVEYORS = [
    {
      id: "1",
      name: "Samuel Doe",
      location: "Paynesville, Monrovia",
      image:
        "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
      verified: true,
    },
    {
      id: "2",
      name: "Michael Johnson",
      location: "Congo Town",
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      verified: true,
    },
    {
      id: "3",
      name: "Andrew Wilson",
      location: "Sinkor",
      image:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
      verified: false,
    },
  ];
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    muted: "#666",
    light: "#F2F4F7",
  };
  
  export default function SurveyorList() {
    const router = useRouter();
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
  
        {/* ===== BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <View style={styles.backRow}>
                <Ionicons name="arrow-back" size={20} color={COLORS.white} />
                <Text style={styles.backText}>Back</Text>
              </View>
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
            <View style={{ width: 60 }} />
          </View>
        </View>
  
        {/* ===== MENU BAR ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Builders", "Surveyors", "Contact Agent"].map(
            (item) => (
              <Text key={item} style={styles.menuText}>
                {item}
              </Text>
            )
          )}
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== SEARCH BAR ===== */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={COLORS.primary} />
            <Text style={styles.searchText}>Search surveyors</Text>
          </View>
  
          {/* ===== SURVEYOR LIST ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Surveyors</Text>
  
            {SURVEYORS.map((surveyor) => (
              <TouchableOpacity
                key={surveyor.id}
                style={styles.card}
                onPress={() => router.push(`/surveyor/${surveyor.id}`)}
              >
                <Image
                  source={{ uri: surveyor.image }}
                  style={styles.avatar}
                />
  
                {surveyor.verified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons
                      name="star"
                      size={12}
                      color={COLORS.white}
                    />
                  </View>
                )}
  
                <View style={styles.cardInfo}>
                  <Text style={styles.name}>{surveyor.name}</Text>
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location"
                      size={14}
                      color={COLORS.primary}
                    />
                    <Text style={styles.location}>
                      {surveyor.location}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
  
          <View style={{ height: 40 }} />
        </ScrollView>
      </>
    );
  }
  
  /* ================= STYLES ================= */
  
  const styles = StyleSheet.create({
    banner: {
      backgroundColor: COLORS.primary,
      paddingTop: 60,
      paddingBottom: 16,
    },
    bannerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      alignItems: "center",
    },
    bannerTitle: {
      color: COLORS.white,
      fontSize: 20,
      fontWeight: "700",
    },
    backRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    backText: {
      color: COLORS.white,
      marginLeft: 6,
      fontWeight: "600",
    },
    menuBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: 10,
      backgroundColor: COLORS.white,
    },
    menuText: {
      color: COLORS.primary,
      fontWeight: "700",
    },
    searchBar: {
      flexDirection: "row",
      alignItems: "center",
      margin: 16,
      padding: 14,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      backgroundColor: COLORS.light,
    },
    searchText: {
      marginLeft: 8,
      color: COLORS.muted,
    },
    section: {
      paddingHorizontal: 16,
      marginTop: 8,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: COLORS.primary,
      marginBottom: 12,
    },
    card: {
      flexDirection: "row",
      backgroundColor: COLORS.light,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: "center",
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
    },
    verifiedBadge: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: COLORS.primary,
      padding: 6,
      borderRadius: 20,
    },
    cardInfo: {
      marginLeft: 12,
    },
    name: {
      fontWeight: "700",
      fontSize: 14,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 4,
    },
    location: {
      marginLeft: 4,
      color: COLORS.muted,
      fontSize: 12,
    },
  });
  