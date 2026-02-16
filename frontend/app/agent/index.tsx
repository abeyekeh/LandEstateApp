import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    StatusBar,
  } from "react-native";
  import { Stack, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  export default function AgentListPage() {
    const router = useRouter();
  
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
  
            <Text style={styles.bannerTitle}>CONTACT AGENT</Text>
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
  
        {/* ===== SEARCH BAR ===== */}
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={18} color={COLORS.primary} />
          <TextInput
            placeholder="Search agents by name or location"
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== TOP AGENTS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Agents</Text>
  
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {TOP_AGENTS.map((agent) => (
                <TouchableOpacity
                  key={agent.id}
                  style={styles.topAgentCard}
                  onPress={() => router.push(`/agent/${agent.id}`)}
                >
                  <Image source={{ uri: agent.image }} style={styles.agentImage} />
  
                  {/* VERIFIED STAR */}
                  <View style={styles.starBadge}>
                    <Ionicons name="star" size={14} color={COLORS.white} />
                  </View>
  
                  <Text style={styles.agentName}>{agent.name}</Text>
  
                  <View style={styles.locationRow}>
                    <Ionicons name="location" size={13} color={COLORS.primary} />
                    <Text style={styles.agentLocation}>{agent.location}</Text>
                  </View>
  
                  <Text style={styles.agentPhone}>{agent.phone}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
  
          {/* ===== ALL AGENTS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Agents</Text>
  
            {AGENTS.map((agent) => (
              <TouchableOpacity
                key={agent.id}
                style={styles.agentRow}
                onPress={() => router.push(`/agent/${agent.id}`)}
              >
                <Image source={{ uri: agent.image }} style={styles.agentAvatar} />
  
                <View style={{ flex: 1 }}>
                  <Text style={styles.agentName}>{agent.name}</Text>
  
                  <View style={styles.locationRow}>
                    <Ionicons name="location" size={13} color={COLORS.primary} />
                    <Text style={styles.agentLocation}>
                      {agent.location}
                    </Text>
                  </View>
  
                  <Text style={styles.agentPhone}>{agent.phone}</Text>
                </View>
  
                <View style={styles.agentBadge}>
                  <Text style={styles.agentBadgeText}>Agent</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
  
          <View style={{ height: 40 }} />
        </ScrollView>
      </>
    );
  }
  
  /* ================= DATA ================= */
  
  const TOP_AGENTS = [
    {
      id: "1",
      name: "James Cooper",
      location: "Monrovia",
      phone: "+231 77 123 4567",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      location: "Paynesville",
      phone: "+231 88 765 4321",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];
  
  const AGENTS = [
    {
      id: "1",
      name: "James Cooper",
      location: "Monrovia",
      phone: "+231 77 123 4567",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      location: "Paynesville",
      phone: "+231 88 765 4321",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: "3",
      name: "Michael Brown",
      location: "Sinkor",
      phone: "+231 77 998 1122",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      id: "4",
      name: "Grace Williams",
      location: "Congo Town",
      phone: "+231 88 334 5566",
      image: "https://randomuser.me/api/portraits/women/55.jpg",
    },
    {
      id: "5",
      name: "Daniel Moore",
      location: "Red Light",
      phone: "+231 77 221 8899",
      image: "https://randomuser.me/api/portraits/men/60.jpg",
    },
  ];
  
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
      fontSize: 18,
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
    searchWrapper: {
      flexDirection: "row",
      alignItems: "center",
      margin: 16,
      padding: 14,
      borderRadius: 12,
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      backgroundColor: COLORS.light,
    },
    searchInput: {
      marginLeft: 8,
      flex: 1,
    },
    section: {
      paddingHorizontal: 16,
      marginTop: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "700",
      color: COLORS.primary,
      marginBottom: 10,
    },
    topAgentCard: {
      width: 190,
      backgroundColor: COLORS.light,
      borderRadius: 12,
      marginRight: 12,
      overflow: "hidden",
    },
    agentImage: {
      width: "100%",
      height: 120,
    },
    starBadge: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: COLORS.primary,
      padding: 6,
      borderRadius: 14,
    },
    agentAvatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: 12,
    },
    agentRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: COLORS.white,
      padding: 12,
      borderRadius: 12,
      marginBottom: 12,
    },
    agentName: {
      fontWeight: "700",
    },
    agentLocation: {
      marginLeft: 4,
      fontSize: 12,
      color: COLORS.muted,
    },
    agentPhone: {
      fontSize: 12,
      color: COLORS.primary,
      marginTop: 4,
      fontWeight: "600",
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 4,
    },
    agentBadge: {
      backgroundColor: COLORS.primary,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 14,
    },
    agentBadgeText: {
      color: COLORS.white,
      fontSize: 11,
      fontWeight: "700",
    },
  });
  