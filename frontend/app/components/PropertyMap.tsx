import { Platform, View, Text, StyleSheet } from "react-native";

let MapView: any;
let Marker: any;

if (Platform.OS !== "web") {
  const Maps = require("react-native-maps");
  MapView = Maps.default;
  Marker = Maps.Marker;
}

type Property = {
  latitude: number;
  longitude: number;
};

export default function PropertyMap({ properties = [] }: { properties?: Property[] }) {
  if (Platform.OS === "web") {
    return (
      <View style={styles.webFallback}>
        <Text style={styles.webText}>Map available on mobile devices</Text>
      </View>
    );
  }

  if (!properties.length) return null;

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: properties[0].latitude,
        longitude: properties[0].longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }}
    >
      {properties.map((p, i) => (
        <Marker
          key={i}
          coordinate={{ latitude: p.latitude, longitude: p.longitude }}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  webFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F4F7",
  },
  webText: {
    color: "#666",
    fontWeight: "600",
  },
});
