import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    TextInput,
    Share,
  } from "react-native";
  import { Stack, useLocalSearchParams, useRouter } from "expo-router";
  import { Ionicons } from "@expo/vector-icons";
  import MapView, { Marker } from "react-native-maps";
  import { useRef, useState } from "react";
  
  /* ===== COLORS ===== */
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  import { PROPERTY_DATA } from "../../src/data/properties";

  
  export default function PropertyDetailPage() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const scrollRef = useRef<ScrollView>(null);
  
    const property = PROPERTY_DATA.find((p) => p.id === id);
  
    const [years, setYears] = useState("10");
    const [interest, setInterest] = useState("5");
  
    if (!property) {
      return (
        <View style={styles.center}>
          <Text>Property not found</Text>
        </View>
      );
    }
  
    /* ===== IMAGE NAV ===== */
    const scrollLeft = () => {
      scrollRef.current?.scrollTo({ x: 0, animated: true });
    };
  
    const scrollRight = () => {
      scrollRef.current?.scrollTo({ x: 400, animated: true });
    };
  
    /* ===== SHARE ===== */
    const onShare = async () => {
      await Share.share({
        message: `${property.title} - ${property.location}`,
      });
    };
  
    /* ===== PAYMENT ===== */
    const monthlyPayment = () => {
      const principal = property.price;
      const rate = Number(interest) / 100 / 12;
      const months = Number(years) * 12;
      if (!rate || !months) return "0";
      return (
        (principal * rate) /
        (1 - Math.pow(1 + rate, -months))
      ).toFixed(2);
    };
  
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
  
        {/* ===== BANNER ===== */}
        <View style={styles.banner}>
          <View style={styles.bannerRow}>
            <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
  
            <Text style={styles.bannerTitle}>LAND ESTATE</Text>
  
            <TouchableOpacity onPress={onShare}>
              <Ionicons name="share-social" size={22} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
  
        {/* ===== MENU ===== */}
        <View style={styles.menuBar}>
          {["Properties", "Stores", "Contractors", "Surveyors", "Agent"].map(
            (item) => (
              <Text key={item} style={styles.menuText}>
                {item}
              </Text>
            )
          )}
        </View>
  
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* ===== IMAGE GALLERY (SYNCED) ===== */}
          <View>
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
            >
              {property.images.map((img, index) => (
                <Image key={index} source={{ uri: img }} style={styles.image} />
              ))}
            </ScrollView>
  
            {/* ARROWS */}
            <TouchableOpacity style={styles.leftArrow} onPress={scrollLeft}>
              <Ionicons name="chevron-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
  
            <TouchableOpacity style={styles.rightArrow} onPress={scrollRight}>
              <Ionicons name="chevron-forward" size={24} color={COLORS.white} />
            </TouchableOpacity>
  
            {/* LISTING NO */}
            <View style={styles.listingBadge}>
              <Text style={styles.listingText}>{property.listingNo}</Text>
            </View>
          </View>
  
          {/* ===== DETAILS ===== */}
          <View style={styles.section}>
            <Text style={styles.title}>{property.title}</Text>
  
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color={COLORS.primary} />
              <Text style={styles.locationText}>{property.location}</Text>
            </View>
  
            <Text style={styles.price}>${property.price.toLocaleString()}</Text>
  
            <View style={styles.detailsRow}>
              <Text style={styles.detail}>{property.beds} Beds</Text>
              <Text style={styles.dot}>•</Text>
              <Text style={styles.detail}>{property.baths} Baths</Text>
              <Text style={styles.dot}>•</Text>
              <Text style={styles.detail}>{property.sqft} sqft</Text>
            </View>
          </View>
  
          {/* ===== MAP ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location Map</Text>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: property.latitude,
                longitude: property.longitude,
                latitudeDelta: 0.02,
                longitudeDelta: 0.02,
              }}
            >
              <Marker
                coordinate={{
                  latitude: property.latitude,
                  longitude: property.longitude,
                }}
              />
            </MapView>
          </View>
  
          {/* ===== ACTIONS ===== */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Contact Agent</Text>
            </TouchableOpacity>
  
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryText}>Schedule Showing</Text>
            </TouchableOpacity>
          </View>
  
          {/* ===== CALCULATOR ===== */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Calculator</Text>
  
            <View style={styles.calcRow}>
              <TextInput
                value={years}
                onChangeText={setYears}
                keyboardType="numeric"
                placeholder="Years"
                style={styles.input}
              />
              <TextInput
                value={interest}
                onChangeText={setInterest}
                keyboardType="numeric"
                placeholder="Interest %"
                style={styles.input}
              />
            </View>
  
            <Text style={styles.result}>
              Estimated Payment:{" "}
              <Text style={styles.resultValue}>
                ${monthlyPayment()}
              </Text>
            </Text>
          </View>
  
          <View style={{ height: 40 }} />
        </ScrollView>
      </>
    );
  }
  
  /* ===== STYLES ===== */
  const styles = StyleSheet.create({
    banner: { backgroundColor: COLORS.primary, paddingTop: 60, paddingBottom: 16 },
    bannerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      alignItems: "center",
    },
    bannerTitle: { color: COLORS.white, fontSize: 18, fontWeight: "700" },
    backRow: { flexDirection: "row", alignItems: "center" },
    backText: { color: COLORS.white, marginLeft: 6, fontWeight: "600" },
  
    menuBar: {
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: 10,
      backgroundColor: COLORS.white,
    },
    menuText: { color: COLORS.primary, fontWeight: "700" },
  
    image: { width: 400, height: 220 },
    leftArrow: {
      position: "absolute",
      left: 10,
      top: 90,
      backgroundColor: "rgba(0,0,0,0.4)",
      padding: 6,
      borderRadius: 20,
    },
    rightArrow: {
      position: "absolute",
      right: 10,
      top: 90,
      backgroundColor: "rgba(0,0,0,0.4)",
      padding: 6,
      borderRadius: 20,
    },
  
    listingBadge: {
      position: "absolute",
      bottom: 10,
      right: 10,
      backgroundColor: COLORS.primary,
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 14,
    },
    listingText: { color: COLORS.white, fontWeight: "700", fontSize: 12 },
  
    section: { padding: 16 },
    title: { fontSize: 18, fontWeight: "700" },
    locationRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
    locationText: { marginLeft: 4, color: COLORS.muted },
    price: { marginTop: 8, fontSize: 18, fontWeight: "700", color: COLORS.primary },
  
    detailsRow: { flexDirection: "row", marginTop: 6 },
    detail: { color: COLORS.muted, fontSize: 12 },
    dot: { marginHorizontal: 6, color: COLORS.muted },
  
    sectionTitle: { fontWeight: "700", color: COLORS.primary, marginBottom: 10 },
    map: { height: 180, borderRadius: 12 },
  
    actions: { paddingHorizontal: 16 },
    primaryBtn: {
      backgroundColor: COLORS.primary,
      padding: 14,
      borderRadius: 12,
      marginBottom: 10,
    },
    primaryText: { color: COLORS.white, textAlign: "center", fontWeight: "700" },
    secondaryBtn: {
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      padding: 14,
      borderRadius: 12,
    },
    secondaryText: { color: COLORS.primary, textAlign: "center", fontWeight: "700" },
  
    calcRow: { flexDirection: "row", gap: 10 },
    input: {
      flex: 1,
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      borderRadius: 10,
      padding: 10,
    },
    result: { marginTop: 12, fontWeight: "600" },
    resultValue: { color: COLORS.primary, fontWeight: "700" },
  
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
  });
  