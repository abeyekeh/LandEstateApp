import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions,
  } from "react-native";
  import { Stack, useLocalSearchParams, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  /* 🔒 LOCAL DATA (SAFE – NO BROKEN IMPORTS) */
  const SURVEYORS = [
    {
      id: "1",
      name: "Samuel Doe",
      location: "Paynesville, Monrovia",
      image:
        "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
      verified: true,
      education: "BSc Land Surveying",
      experience: "5 Years",
      rating: 4.5,
      acresSurveyed: 120,
      lands: [
        {
          location: "Paynesville",
          size: "2 Acres",
          date: "Jan 2024",
          images: [
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
          ],
        },
        {
          location: "Red Light",
          size: "1.5 Acres",
          date: "Aug 2023",
          images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
          ],
        },
      ],
    },
    {
      id: "2",
      name: "Michael Johnson",
      location: "Congo Town",
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
      verified: true,
      education: "Diploma in Geomatics",
      experience: "3 Years",
      rating: 4,
      acresSurveyed: 85,
      lands: [
        {
          location: "Congo Town",
          size: "3 Acres",
          date: "Mar 2024",
          images: [
            "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
          ],
        },
      ],
    },
  ];
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    muted: "#666",
    light: "#F2F4F7",
  };
  
  const SCREEN_WIDTH = Dimensions.get("window").width;
  
  export default function SurveyorProfile() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
  
    const surveyor = SURVEYORS.find((s) => s.id === id);
  
    if (!surveyor) {
      return (
        <View style={styles.center}>
          <Text>Surveyor not found</Text>
        </View>
      );
    }
  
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
          {/* ===== PROFILE ===== */}
          <View style={styles.profileBox}>
            <Image source={{ uri: surveyor.image }} style={styles.avatar} />
  
            {surveyor.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="star" size={12} color={COLORS.white} />
              </View>
            )}
  
            <Text style={styles.name}>{surveyor.name}</Text>
  
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color={COLORS.primary} />
              <Text style={styles.location}>{surveyor.location}</Text>
            </View>
          </View>
  
          {/* ===== ABOUT ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Surveyor</Text>
            <Text style={styles.aboutText}>
              Education: {surveyor.education}
            </Text>
            <Text style={styles.aboutText}>
              Experience: {surveyor.experience}
            </Text>
  
            <TouchableOpacity style={styles.chatButton}>
              <Ionicons name="chatbubble" size={16} color={COLORS.white} />
              <Text style={styles.chatText}>Chat with Surveyor</Text>
            </TouchableOpacity>
          </View>
  
          {/* ===== STATS ===== */}
          <View style={styles.statsRow}>
            <Stat label="Acres Surveyed" value={surveyor.acresSurveyed} />
            <Stat label="Rating" value={`${surveyor.rating} ★`} />
          </View>
  
          {/* ===== LAND SURVEYED ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Land Surveyed</Text>
  
            {surveyor.lands.map((land, index) => (
              <View key={index} style={styles.landCard}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {land.images.map((img, i) => (
                    <Image
                      key={i}
                      source={{ uri: img }}
                      style={styles.landImage}
                    />
                  ))}
                </ScrollView>
  
                <Text style={styles.landText}>
                  {land.location} • {land.size}
                </Text>
                <Text style={styles.landDate}>{land.date}</Text>
              </View>
            ))}
          </View>
  
          <View style={{ height: 40 }} />
        </ScrollView>
      </>
    );
  }
  
  /* ===== COMPONENTS ===== */
  
  function Stat({ label, value }: any) {
    return (
      <View style={styles.statBox}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    );
  }
  
  /* ===== STYLES ===== */
  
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
    profileBox: {
      alignItems: "center",
      marginTop: 24,
    },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
    },
    verifiedBadge: {
      position: "absolute",
      right: SCREEN_WIDTH / 2 - 20,
      top: 10,
      backgroundColor: COLORS.primary,
      padding: 6,
      borderRadius: 20,
    },
    name: {
      fontSize: 18,
      fontWeight: "700",
      marginTop: 12,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 4,
    },
    location: {
      marginLeft: 4,
      color: COLORS.muted,
    },
    section: {
      paddingHorizontal: 16,
      marginTop: 24,
    },
    sectionTitle: {
      fontWeight: "700",
      fontSize: 16,
      color: COLORS.primary,
      marginBottom: 10,
    },
    aboutText: {
      color: COLORS.muted,
      marginBottom: 6,
    },
    chatButton: {
      marginTop: 12,
      backgroundColor: COLORS.primary,
      padding: 12,
      borderRadius: 10,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
    chatText: {
      color: COLORS.white,
      marginLeft: 8,
      fontWeight: "700",
    },
    statsRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: 24,
    },
    statBox: {
      alignItems: "center",
    },
    statValue: {
      fontWeight: "700",
      fontSize: 16,
      color: COLORS.primary,
    },
    statLabel: {
      color: COLORS.muted,
      fontSize: 12,
    },
    landCard: {
      backgroundColor: COLORS.light,
      borderRadius: 12,
      padding: 10,
      marginBottom: 12,
    },
    landImage: {
      width: SCREEN_WIDTH - 64,
      height: 140,
      borderRadius: 10,
      marginRight: 10,
    },
    landText: {
      fontWeight: "700",
      marginTop: 8,
    },
    landDate: {
      color: COLORS.muted,
      fontSize: 12,
    },
    center: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
  });
  