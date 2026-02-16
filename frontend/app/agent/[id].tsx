import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    StatusBar,
  } from "react-native";
  import { Stack, useLocalSearchParams, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  /* ================= ALL AGENTS DATA =================
     This must match the agent list page IDs
  =================================================== */
  
  const AGENTS = [
    {
      id: "1",
      name: "James Cooper",
      location: "Monrovia",
      phone: "+231 77 123 4567",
      education: "BSc Real Estate Management",
      joinedDate: "2021-03-10",
      profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
      stats: { sold: 24, leased: 41, rating: 4.5 },
      listings: [
        {
          id: "1",
          title: "Apartment for Rent",
          location: "Sinkor, Monrovia",
          price: "$1,200 / month",
          image:
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
        },
      ],
    },
    {
      id: "2",
      name: "Sarah Johnson",
      location: "Paynesville",
      phone: "+231 88 456 8899",
      education: "Certified Property Broker",
      joinedDate: "2022-06-01",
      profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
      stats: { sold: 18, leased: 29, rating: 4.0 },
      listings: [
        {
          id: "2",
          title: "Land for Sale",
          location: "Paynesville",
          price: "$15,000",
          image:
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
        },
      ],
    },
    {
      id: "3",
      name: "Michael Doe",
      location: "Congo Town",
      phone: "+231 77 990 2233",
      education: "Civil Engineer / Realtor",
      joinedDate: "2020-01-15",
      profileImage: "https://randomuser.me/api/portraits/men/56.jpg",
      stats: { sold: 31, leased: 52, rating: 4.8 },
      listings: [
        {
          id: "3",
          title: "Unfinished Building",
          location: "Red Light",
          price: "$45,000",
          image:
            "https://images.unsplash.com/photo-1599423300746-b62533397364",
        },
      ],
    },
  ];
  
  /* ================= HELPERS ================= */
  
  function getExperience(joinedDate: string) {
    const start = new Date(joinedDate);
    const now = new Date();
    const days = Math.floor(
      (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    const years = Math.floor(days / 365);
    const months = Math.floor((days % 365) / 30);
  
    if (years > 0) return `${years} year(s) ${months} month(s)`;
    if (months > 0) return `${months} month(s)`;
    return `${days} day(s)`;
  }
  
  /* ================= PAGE ================= */
  
  export default function AgentProfilePage() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
  
    const agent = AGENTS.find((a) => a.id === String(id));
  
    if (!agent) {
      return (
        <View style={styles.center}>
          <Text>Agent not found</Text>
        </View>
      );
    }
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <StatusBar barStyle="light-content" />
  
        {/* ===== BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity
              style={styles.backRow}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={18} color={COLORS.white} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>AGENT PROFILE</Text>
            <View style={{ width: 60 }} />
          </View>
        </View>
  
        {/* ===== MENU BAR ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Builders", "Surveyors", "Contact Agent"].map(
            (item) => (
              <TouchableOpacity key={item}>
                <Text style={styles.menuText}>{item}</Text>
              </TouchableOpacity>
            )
          )}
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== PROFILE ===== */}
          <View style={styles.profileSection}>
            <Image
              source={{ uri: agent.profileImage }}
              style={styles.profileImage}
            />
            <Text style={styles.agentName}>{agent.name}</Text>
  
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color={COLORS.primary} />
              <Text style={styles.agentLocation}>{agent.location}</Text>
            </View>
          </View>
  
          {/* ===== ABOUT ME ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.aboutText}>📞 {agent.phone}</Text>
            <Text style={styles.aboutText}>🎓 {agent.education}</Text>
            <Text style={styles.aboutText}>
              ⏱ Experience: {getExperience(agent.joinedDate)}
            </Text>
          </View>
  
          {/* ===== STATS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Agent Statistics</Text>
  
            <View style={styles.statsRow}>
              <Stat label="Sold" value={agent.stats.sold} />
              <Stat label="Leased" value={agent.stats.leased} />
              <Rating value={agent.stats.rating} />
            </View>
          </View>
  
          {/* ===== LISTINGS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Listings</Text>
  
            {agent.listings.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.listingCard}
                onPress={() => router.push(`/property/${item.id}`)}
              >
                <Image source={{ uri: item.image }} style={styles.listingImage} />
                <View>
                  <Text style={styles.listingTitle}>{item.title}</Text>
                  <Text style={styles.listingLocation}>{item.location}</Text>
                  <Text style={styles.listingPrice}>{item.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
  
          <View style={{ height: 40 }} />
        </ScrollView>
      </>
    );
  }
  
  /* ================= COMPONENTS ================= */
  
  function Stat({ label, value }: any) {
    return (
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    );
  }
  
  function Rating({ value }: any) {
    return (
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{value}</Text>
        <View style={{ flexDirection: "row", marginTop: 4 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Ionicons
              key={i}
              name={
                value >= i
                  ? "star"
                  : value >= i - 0.5
                  ? "star-half"
                  : "star-outline"
              }
              size={14}
              color={COLORS.primary}
            />
          ))}
        </View>
      </View>
    );
  }
  
  /* ================= STYLES ================= */
  
  const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    banner: { backgroundColor: COLORS.primary, paddingTop: 60, paddingBottom: 16 },
    bannerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      alignItems: "center",
    },
    bannerTitle: { color: COLORS.white, fontSize: 18, fontWeight: "700" },
    backRow: { flexDirection: "row", alignItems: "center" },
    backText: { color: COLORS.white, marginLeft: 6 },
    menuBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: 10,
      backgroundColor: COLORS.white,
    },
    menuText: { color: COLORS.primary, fontWeight: "700" },
    profileSection: { alignItems: "center", marginTop: 24 },
    profileImage: { width: 110, height: 110, borderRadius: 55 },
    agentName: { fontSize: 18, fontWeight: "700", marginTop: 10 },
    agentLocation: { marginLeft: 4, color: COLORS.muted },
    section: { paddingHorizontal: 16, marginTop: 20 },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: COLORS.primary,
      marginBottom: 10,
    },
    aboutText: { fontSize: 13, color: COLORS.muted, marginBottom: 6 },
    statsRow: { flexDirection: "row", justifyContent: "space-between" },
    statBox: {
      flex: 1,
      backgroundColor: COLORS.light,
      padding: 12,
      borderRadius: 12,
      marginRight: 8,
      alignItems: "center",
    },
    statNumber: { fontSize: 18, fontWeight: "700", color: COLORS.primary },
    statLabel: { fontSize: 11, color: COLORS.muted },
    listingCard: {
      flexDirection: "row",
      backgroundColor: COLORS.white,
      borderRadius: 12,
      marginBottom: 12,
      overflow: "hidden",
    },
    listingImage: { width: 90, height: 90, marginRight: 10 },
    listingTitle: { fontWeight: "700", marginTop: 8 },
    listingLocation: { color: COLORS.muted, fontSize: 12 },
    listingPrice: { fontWeight: "700", color: COLORS.primary },
    locationRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  });
  