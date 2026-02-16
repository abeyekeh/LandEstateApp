import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    TextInput,
  } from "react-native";
  import { Stack, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  /* ================= DATA ================= */
  
  const CONTRACTORS = [
    {
      id: "1",
      name: "Samuel Doe",
      specialty: "Plumber",
      location: "Paynesville, Monrovia",
      image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
    },
    {
      id: "2",
      name: "Mary Johnson",
      specialty: "Electrician",
      location: "Sinkor, Monrovia",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
    },
    {
      id: "3",
      name: "James Cooper",
      specialty: "Roofer",
      location: "Congo Town",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    },
  ];
  
  /* ================= PAGE ================= */
  
  export default function ContractorsPage() {
    const router = useRouter();
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
  
        {/* ===== BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity
              style={styles.backRow}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.white} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
            <View style={{ width: 60 }} />
          </View>
        </View>
  
        {/* ===== MENU BAR ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Stores", "Contractors", "Surveyors", "Agents"].map(
            (item) => (
              <Text key={item} style={styles.menuText}>
                {item}
              </Text>
            )
          )}
        </View>
  
        {/* ===== SEARCH BAR ===== */}
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={18} color={COLORS.primary} />
          <TextInput
            placeholder="Search contractors"
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== TOP CONTRACTORS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Contractors</Text>
  
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CONTRACTORS.map((contractor) => (
                <TouchableOpacity
                  key={contractor.id}
                  activeOpacity={0.85}
                  onPress={() =>
                    router.push(`/contractor/${contractor.id}`)
                  }
                  style={styles.topCard}
                >
                  <Image
                    source={{ uri: contractor.image }}
                    style={styles.topImage}
                  />
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {contractor.specialty}
                    </Text>
                  </View>
                  <Text style={styles.name}>{contractor.name}</Text>
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location"
                      size={13}
                      color={COLORS.primary}
                    />
                    <Text style={styles.location}>
                      {contractor.location}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
  
          {/* ===== ALL CONTRACTORS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Contractors</Text>
  
            {CONTRACTORS.map((contractor) => (
              <TouchableOpacity
                key={contractor.id}
                activeOpacity={0.9}
                style={styles.listCard}
                onPress={() =>
                  router.push(`/contractor/${contractor.id}`)
                }
              >
                <Image
                  source={{ uri: contractor.image }}
                  style={styles.listImage}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{contractor.name}</Text>
                  <Text style={styles.specialty}>
                    {contractor.specialty}
                  </Text>
                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location"
                      size={13}
                      color={COLORS.primary}
                    />
                    <Text style={styles.location}>
                      {contractor.location}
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
    topCard: {
      width: 200,
      backgroundColor: COLORS.light,
      borderRadius: 12,
      marginRight: 12,
      paddingBottom: 10,
    },
    topImage: {
      width: "100%",
      height: 120,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    badge: {
      position: "absolute",
      top: 8,
      right: 8,
      backgroundColor: COLORS.primary,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 14,
    },
    badgeText: {
      color: COLORS.white,
      fontSize: 11,
      fontWeight: "700",
    },
    name: {
      fontWeight: "700",
      paddingHorizontal: 10,
      marginTop: 8,
    },
    specialty: {
      color: COLORS.muted,
      fontSize: 12,
      paddingHorizontal: 10,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      marginTop: 4,
    },
    location: {
      marginLeft: 4,
      fontSize: 12,
      color: COLORS.muted,
    },
    listCard: {
      flexDirection: "row",
      backgroundColor: COLORS.white,
      borderRadius: 12,
      padding: 10,
      marginBottom: 12,
      alignItems: "center",
    },
    listImage: {
      width: 70,
      height: 70,
      borderRadius: 10,
      marginRight: 10,
    },
  });
  