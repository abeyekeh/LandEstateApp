import { View, Text, Image, StyleSheet } from "react-native";

type Props = {
  price: string;
  location: string;
  type: string;
};

export default function PropertyCard({ price, location, type }: Props) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: "https://picsum.photos/400/300" }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.location}>{location}</Text>
        <Text style={styles.type}>{type}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    height: 180,
    width: "100%",
  },
  info: {
    padding: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
  },
  location: {
    marginTop: 4,
    color: "#555",
  },
  type: {
    marginTop: 6,
    fontSize: 12,
    color: "#777",
  },
});
