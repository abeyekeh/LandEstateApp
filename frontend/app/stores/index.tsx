import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TextInput,
    TouchableOpacity,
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
  
  const STORES = [
    {
      id: "1",
      name: "BuildMart Liberia",
      location: "Sinkor, Monrovia",
      phone: "+231 777 123 456",
      image:
        "https://images.unsplash.com/photo-1581092334904-6c8f1c1d8f2c",
    },
    {
      id: "2",
      name: "Ace Hardware Depot",
      location: "Paynesville",
      phone: "+231 888 456 789",
      image:
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344",
    },
    {
      id: "3",
      name: "Monrovia Builders Supply",
      location: "Congo Town",
      phone: "+231 770 888 222",
      image:
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
    },
  ];
  
  /* ================= PAGE ================= */
  
  export default function StoresPage() {
    const router = useRouter();
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
  
        {/* ===== BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
            <View style={{ width: 24 }} />
          </View>
        </View>
  
        {/* ===== MENU BAR ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Stores", "Builders", "Surveyors", "Contact Agent"].map(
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
            placeholder="Search stores or materials"
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== TOP STORES ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Stores</Text>
  
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {STORES.map((store) => (
                <TouchableOpacity
                  key={store.id}
                  activeOpacity={0.85}
                  onPress={() => router.push(`/stores/${store.id}`)}
                >
                  <View style={styles.topStoreCard}>
                    <Image
                      source={{ uri: store.image }}
                      style={styles.storeImage}
                    />
                    <Text style={styles.storeName}>{store.name}</Text>
                    <Text style={styles.storeLocation}>{store.location}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
  
          {/* ===== ALL STORES ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>All Stores</Text>
  
            {STORES.map((store) => (
              <TouchableOpacity
                key={store.id}
                activeOpacity={0.85}
                onPress={() => router.push(`/stores/${store.id}`)}
              >
                <View style={styles.storeCard}>
                  <Image
                    source={{ uri: store.image }}
                    style={styles.listImage}
                  />
  
                  <View style={{ flex: 1 }}>
                    <Text style={styles.storeName}>{store.name}</Text>
  
                    <View style={styles.row}>
                      <Ionicons
                        name="location"
                        size={14}
                        color={COLORS.primary}
                      />
                      <Text style={styles.storeLocation}>
                        {store.location}
                      </Text>
                    </View>
  
                    <View style={styles.row}>
                      <Ionicons
                        name="call"
                        size={14}
                        color={COLORS.primary}
                      />
                      <Text style={styles.storePhone}>{store.phone}</Text>
                    </View>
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
    topStoreCard: {
      width: 200,
      backgroundColor: COLORS.light,
      borderRadius: 12,
      marginRight: 12,
      paddingBottom: 10,
    },
    storeImage: {
      width: "100%",
      height: 120,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    storeName: {
      fontWeight: "700",
      paddingHorizontal: 10,
      marginTop: 8,
    },
    storeLocation: {
      fontSize: 12,
      color: COLORS.muted,
      marginLeft: 4,
    },
    storePhone: {
      fontSize: 12,
      color: COLORS.primary,
      marginLeft: 4,
      marginTop: 2,
    },
    storeCard: {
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
    row: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 2,
    },
  });
  