import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = (width - 48) / 3;

const COLORS = {
  primary: "#0B2C4D",
  white: "#FFFFFF",
  light: "#F2F4F7",
  muted: "#666",
};

/* ================= STORE DATA ================= */

const STORES = [
  {
    id: "1",
    name: "BuildMart Liberia",
    location: "Sinkor, Monrovia",
    phone: "+231 777 123 456",
    inventory: [
      {
        name: "Cement (50kg)",
        price: "$12",
        qty: "200",
        sale: true,
        image:
          "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
      },
      {
        name: "Paint (20L)",
        price: "$35",
        qty: "60",
        sale: true,
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      },
      {
        name: "Steel Rod",
        price: "$15",
        qty: "180",
        sale: false,
        image:
          "https://images.unsplash.com/photo-1598300056393-4aac492f4344",
      },
    ],
  },

  {
    id: "2",
    name: "Ace Hardware Depot",
    location: "Paynesville",
    phone: "+231 888 456 789",
    inventory: [
      {
        name: "Roofing Zinc",
        price: "$25",
        qty: "120",
        sale: true,
        image:
          "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
      },
      {
        name: "Tiles",
        price: "$18",
        qty: "90",
        sale: true,
        image:
          "https://images.unsplash.com/photo-1582582494700-42d3d4a8a36b",
      },
      {
        name: "PVC Pipe",
        price: "$8",
        qty: "300",
        sale: false,
        image:
          "https://images.unsplash.com/photo-1621905252472-943afaa20e20",
      },
    ],
  },
];

/* ================= PAGE ================= */

export default function StoreProfilePage() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const store = STORES.find((s) => s.id === id);

  if (!store) {
    return (
      <View style={styles.center}>
        <Text>Store not found</Text>
      </View>
    );
  }

  // 🔹 Hot Deals now correctly work for ALL stores
  const hotDeals = store.inventory.filter((item) => item.sale);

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

          <Text style={styles.bannerTitle}>{store.name}</Text>
          <View style={{ width: 40 }} />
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
          placeholder="Search store inventory"
          placeholderTextColor={COLORS.muted}
          style={styles.searchInput}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ===== HOT DEALS ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hot Deals</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {hotDeals.map((item, index) => (
              <View key={index} style={styles.dealWrap}>
                <Image source={{ uri: item.image }} style={styles.dealImage} />
                <View style={styles.hotBadge}>
                  <Text style={styles.hotText}>SALE</Text>
                </View>

                <View style={styles.dealInfo}>
                  <Text style={styles.dealName}>{item.name}</Text>
                  <Text style={styles.dealPrice}>{item.price}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ===== STORE INFO ===== */}
        <View style={styles.section}>
          <View style={styles.row}>
            <Ionicons name="location" size={16} color={COLORS.primary} />
            <Text style={styles.text}>{store.location}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="call" size={16} color={COLORS.primary} />
            <Text style={styles.text}>{store.phone}</Text>
          </View>
        </View>

        {/* ===== INVENTORY ===== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inventory</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {store.inventory.map((item, index) => (
              <View key={index} style={styles.itemCard}>
                {item.sale && (
                  <View style={styles.saleBadge}>
                    <Text style={styles.saleText}>HOT</Text>
                  </View>
                )}
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{item.price}</Text>
                <Text style={styles.itemQty}>{item.qty} in stock</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* ===== CART ===== */}
      <TouchableOpacity style={styles.cartBtn}>
        <Ionicons name="cart" size={24} color={COLORS.white} />
      </TouchableOpacity>
    </>
  );
}

/* ================= STYLES (UNCHANGED) ================= */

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
  backRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    color: COLORS.white,
    marginLeft: 6,
    fontWeight: "600",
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
    fontWeight: "700",
    fontSize: 16,
    color: COLORS.primary,
    marginBottom: 10,
  },
  dealWrap: {
    marginRight: 12,
    width: 220,
  },
  dealImage: {
    width: "100%",
    height: 140,
    borderRadius: 12,
  },
  dealInfo: {
    marginTop: 6,
  },
  dealName: {
    fontWeight: "700",
    fontSize: 13,
  },
  dealPrice: {
    color: COLORS.primary,
    fontWeight: "700",
  },
  hotBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  hotText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  text: {
    marginLeft: 6,
    color: COLORS.muted,
  },
  itemCard: {
    width: ITEM_WIDTH,
    backgroundColor: COLORS.light,
    borderRadius: 12,
    padding: 10,
    marginRight: 12,
  },
  itemImage: {
    width: "100%",
    height: 80,
    borderRadius: 8,
  },
  saleBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    zIndex: 1,
  },
  saleText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "700",
  },
  itemName: {
    fontWeight: "700",
    marginTop: 6,
    fontSize: 12,
  },
  itemPrice: {
    color: COLORS.primary,
    fontWeight: "700",
    marginTop: 2,
  },
  itemQty: {
    fontSize: 11,
    color: COLORS.muted,
  },
  cartBtn: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
