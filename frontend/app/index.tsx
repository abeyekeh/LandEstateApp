import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useRef } from "react";
import PropertyMap from "./components/PropertyMap";
import { PROPERTY_DATA } from "../src/data/properties";

const SCREEN_WIDTH = Dimensions.get("window").width;

const COLORS = {
  primary: "#0B2C4D",
  white: "#FFFFFF",
  light: "#F2F4F7",
  muted: "#666",
};

const SPONSORS = [
  {
    name: "BuildMart Liberia",
    role: "Store",
    location: "Monrovia",
    image: "https://images.unsplash.com/photo-1581092334904-6c8f1c1d8f2c",
  },
  {
    name: "Elite Contractors",
    role: "Contractor",
    location: "Sinkor",
    image: "https://images.unsplash.com/photo-1581091870627-3a9c8b3a1c1a",
  },
  {
    name: "Accurate Survey",
    role: "Surveyor",
    location: "Paynesville",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
  },
  {
    name: "James Cooper",
    role: "Agent",
    location: "Congo Town",
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
  },
];

export default function LandingPage() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      {/* ===== BANNER ===== */}
      <View style={styles.banner}>
        <View style={styles.bannerRow}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.bannerTitle}>LAND ESTATE</Text>
          <View style={{ width: 60 }} />
        </View>
      </View>

      {/* ===== MENU BAR ===== */}
      <View style={styles.menuBar}>
        <Text style={styles.menuText}>Properties</Text>

        <TouchableOpacity onPress={() => router.push("/stores")}>
          <Text style={styles.menuText}>Stores</Text>
        </TouchableOpacity>

        {/* CHANGED: Builders → Contractors */}
        <TouchableOpacity onPress={() => router.push("/contractor")}>
          <Text style={styles.menuText}>Contractors</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/surveyor")}>
          <Text style={styles.menuText}>Surveyors</Text>
        </TouchableOpacity>

        {/* CHANGED: Contact Agent → Agents */}
        <TouchableOpacity onPress={() => router.push("/agent")}>
          <Text style={styles.menuText}>Agents</Text>
        </TouchableOpacity>
      </View>

      {/* ===== SEARCH BAR ===== */}
      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={18} color={COLORS.primary} />
        <TextInput
          placeholder="Search properties by location, type, or price"
          placeholderTextColor={COLORS.muted}
          style={styles.searchInput}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ===== MAP ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>LOCATION</Text>
          <View style={styles.mapBox}>
            <PropertyMap properties={PROPERTY_DATA} />
          </View>
        </View>

        {/* ===== PROPERTY LIST ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROPERTY LIST</Text>

          {PROPERTY_DATA.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onPress={() => router.push(`/property/${property.id}`)}
            />
          ))}
        </View>

        {/* ===== PAGE NAVIGATION ===== */}
        <View style={styles.pageNav}>
          <Text style={styles.pageNumberActive}>1</Text>
          <Text style={styles.pageNumber}>2</Text>
          <Text style={styles.pageNumber}>3</Text>
        </View>

        {/* ===== SPONSORS ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sponsored Professionals</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SPONSORS.map((item, index) => (
              <View key={index} style={styles.sponsorCard}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.sponsorImage}
                />
                <View style={styles.sponsorBadge}>
                  <Text style={styles.sponsorBadgeText}>{item.role}</Text>
                </View>
                <Text style={styles.sponsorName}>{item.name}</Text>
                <View style={styles.locationRow}>
                  <Ionicons
                    name="location"
                    size={13}
                    color={COLORS.primary}
                  />
                  <Text style={styles.sponsorLocation}>{item.location}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

/* ================= PROPERTY CARD ================= */

function PropertyCard({ property, onPress }: any) {
  const scrollRef = useRef<ScrollView>(null);

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <View style={styles.card}>
        <View>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          >
            {property.images.map((img: string, idx: number) => (
              <Image
                key={idx}
                source={{ uri: img }}
                style={styles.propertyImage}
              />
            ))}
          </ScrollView>

          <TouchableOpacity
            style={styles.leftArrow}
            onPress={() =>
              scrollRef.current?.scrollTo({ x: 0, animated: true })
            }
          >
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rightArrow}
            onPress={() =>
              scrollRef.current?.scrollTo({
                x: SCREEN_WIDTH,
                animated: true,
              })
            }
          >
            <Ionicons name="chevron-forward" size={22} color="#fff" />
          </TouchableOpacity>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{property.status}</Text>
          </View>

          <View style={styles.listingBadge}>
            <Text style={styles.listingText}>{property.listingNo}</Text>
          </View>
        </View>

        <Text style={styles.cardTitle}>{property.title}</Text>

        <View style={styles.locationRow}>
          <Ionicons name="location" size={14} color={COLORS.primary} />
          <Text style={styles.cardLocation}>{property.location}</Text>
        </View>

        <Text style={styles.cardPrice}>
          ${property.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </Text>
      </View>
    </TouchableOpacity>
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
  loginButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  loginText: {
    color: COLORS.primary,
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
  mapBox: {
    height: 160,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: COLORS.light,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
  },
  propertyImage: {
    width: SCREEN_WIDTH - 32,
    height: 180,
  },
  leftArrow: {
    position: "absolute",
    left: 10,
    top: 80,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 20,
  },
  rightArrow: {
    position: "absolute",
    right: 10,
    top: 80,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6,
    borderRadius: 20,
  },
  statusBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  statusText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  listingBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  listingText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  cardTitle: {
    fontWeight: "700",
    fontSize: 15,
    paddingHorizontal: 12,
    marginTop: 10,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginTop: 4,
  },
  cardLocation: {
    marginLeft: 4,
    color: COLORS.muted,
  },
  cardPrice: {
    paddingHorizontal: 12,
    marginVertical: 8,
    fontWeight: "700",
    color: COLORS.primary,
  },
  pageNav: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  pageNumber: {
    marginHorizontal: 8,
    color: COLORS.muted,
    fontWeight: "700",
  },
  pageNumberActive: {
    marginHorizontal: 8,
    color: COLORS.primary,
    fontWeight: "700",
  },
  sponsorCard: {
    width: 190,
    backgroundColor: COLORS.light,
    borderRadius: 12,
    marginRight: 12,
    overflow: "hidden",
  },
  sponsorImage: {
    width: "100%",
    height: 120,
  },
  sponsorBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  sponsorBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  sponsorName: {
    fontWeight: "700",
    paddingHorizontal: 10,
    marginTop: 8,
  },
  sponsorLocation: {
    marginLeft: 4,
    fontSize: 12,
    color: COLORS.muted,
    paddingBottom: 10,
  },
});
