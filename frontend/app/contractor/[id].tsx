import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
  } from "react-native";
  import { Stack, useLocalSearchParams, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
    star: "#FDBA12",
  };
  
  /* ================= MOCK DATA ================= */
  
  const CONTRACTORS = [
    {
      id: "1",
      name: "Samuel Doe",
      specialty: "Plumber",
      education: "Diploma in Plumbing Technology",
      experience: "8 Years",
      location: "Paynesville, Monrovia",
      image: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1",
      projectsCompleted: 128,
      rating: 4.5,
      projects: [
        {
          date: "Jan 2024",
          location: "Sinkor",
          description: "Full plumbing installation for duplex house",
          images: [
            "https://images.unsplash.com/photo-1581579185169-4c2b3c0c59b9",
            "https://images.unsplash.com/photo-1597008641621-44c27a9a0f63",
          ],
        },
        {
          date: "Aug 2023",
          location: "Congo Town",
          description: "Bathroom and kitchen pipe replacement",
          images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
          ],
        },
      ],
    },
    {
      id: "2",
      name: "Mary Johnson",
      specialty: "Electrician",
      education: "Certified Electrical Technician",
      experience: "6 Years",
      location: "Sinkor, Monrovia",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6",
      projectsCompleted: 94,
      rating: 4.8,
      projects: [
        {
          date: "Feb 2024",
          location: "Red Light",
          description: "Complete house wiring and breaker installation",
          images: [
            "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
          ],
        },
      ],
    },
  ];
  
  /* ================= PAGE ================= */
  
  export default function ContractorProfilePage() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
  
    const contractor = CONTRACTORS.find((c) => c.id === id);
  
    if (!contractor) {
      return (
        <View style={styles.center}>
          <Text>Contractor not found</Text>
        </View>
      );
    }
  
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
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== PROFILE ===== */}
          <View style={styles.profileCard}>
            <Image source={{ uri: contractor.image }} style={styles.profileImage} />
            <Text style={styles.name}>{contractor.name}</Text>
  
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color={COLORS.primary} />
              <Text style={styles.location}>{contractor.location}</Text>
            </View>
  
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{contractor.specialty}</Text>
            </View>
          </View>
  
          {/* ===== ABOUT ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.aboutText}>
              Education: {contractor.education}
            </Text>
            <Text style={styles.aboutText}>
              Specialty: {contractor.specialty}
            </Text>
            <Text style={styles.aboutText}>
              Experience: {contractor.experience}
            </Text>
          </View>
  
          {/* ===== STATS ===== */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>
                {contractor.projectsCompleted}
              </Text>
              <Text style={styles.statLabel}>Projects Completed</Text>
            </View>
  
            <View style={styles.statBox}>
              <Text style={styles.statValue}>
                {contractor.rating} ★
              </Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
  
          {/* ===== CHAT BUTTON ===== */}
          <TouchableOpacity style={styles.chatButton}>
            <Ionicons name="chatbubble-ellipses" size={18} color={COLORS.white} />
            <Text style={styles.chatText}>Chat with Contractor</Text>
          </TouchableOpacity>
  
          {/* ===== PROJECTS ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Completed Projects</Text>
  
            {contractor.projects.map((project, index) => (
              <View key={index} style={styles.projectCard}>
                <Text style={styles.projectDate}>{project.date}</Text>
                <Text style={styles.projectLocation}>{project.location}</Text>
                <Text style={styles.projectDesc}>{project.description}</Text>
  
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {project.images.map((img, idx) => (
                    <Image
                      key={idx}
                      source={{ uri: img }}
                      style={styles.projectImage}
                    />
                  ))}
                </ScrollView>
              </View>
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
    profileCard: {
      alignItems: "center",
      padding: 20,
      backgroundColor: COLORS.white,
    },
    profileImage: {
      width: 110,
      height: 110,
      borderRadius: 55,
    },
    name: {
      fontSize: 18,
      fontWeight: "700",
      marginTop: 10,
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
    badge: {
      marginTop: 8,
      backgroundColor: COLORS.primary,
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 14,
    },
    badgeText: {
      color: COLORS.white,
      fontSize: 12,
      fontWeight: "700",
    },
    section: {
      paddingHorizontal: 16,
      marginTop: 16,
    },
    sectionTitle: {
      fontWeight: "700",
      color: COLORS.primary,
      marginBottom: 8,
    },
    aboutText: {
      color: COLORS.muted,
      marginBottom: 4,
    },
    statsRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: 16,
    },
    statBox: {
      alignItems: "center",
    },
    statValue: {
      fontSize: 18,
      fontWeight: "700",
      color: COLORS.primary,
    },
    statLabel: {
      fontSize: 12,
      color: COLORS.muted,
    },
    chatButton: {
      flexDirection: "row",
      backgroundColor: COLORS.primary,
      margin: 16,
      padding: 14,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
    },
    chatText: {
      color: COLORS.white,
      marginLeft: 8,
      fontWeight: "700",
    },
    projectCard: {
      backgroundColor: COLORS.light,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
    },
    projectDate: {
      fontWeight: "700",
      color: COLORS.primary,
    },
    projectLocation: {
      color: COLORS.muted,
      fontSize: 12,
    },
    projectDesc: {
      marginVertical: 6,
      color: COLORS.muted,
    },
    projectImage: {
      width: 140,
      height: 100,
      borderRadius: 10,
      marginRight: 8,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });
  
