import {
    View,
    Text,
    Modal,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
  } from "react-native";
  import { Ionicons } from "@expo/vector-icons";
  import { useRouter } from "expo-router";
  
  const COLORS = {
    primary: "#0B2C4D",
    white: "#FFFFFF",
    light: "#F2F4F7",
    muted: "#666",
  };
  
  const AGENTS = [
    {
      id: "a1",
      name: "James K. Johnson",
      location: "Monrovia",
      phone: "+231 777 123 456",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a",
      verified: true,
    },
    {
      id: "a2",
      name: "Sarah M. Doe",
      location: "Paynesville",
      phone: "+231 888 456 789",
      image:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
      verified: true,
    },
  ];
  
  export default function AgentListModal({
    visible,
    onClose,
  }: {
    visible: boolean;
    onClose: () => void;
  }) {
    const router = useRouter();
  
    return (
      <Modal visible={visible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.title}>Verified Agents</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={22} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
  
            <ScrollView>
              {AGENTS.map((agent) => (
                <TouchableOpacity
                  key={agent.id}
                  style={styles.card}
                  onPress={() => {
                    onClose();
                    router.push(`/agent/${agent.id}`);
                  }}
                >
                  <Image source={{ uri: agent.image }} style={styles.avatar} />
  
                  <View style={{ flex: 1 }}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name}>{agent.name}</Text>
                      {agent.verified && (
                        <Ionicons
                          name="checkmark-circle"
                          size={16}
                          color={COLORS.primary}
                        />
                      )}
                    </View>
  
                    <Text style={styles.text}>{agent.location}</Text>
                    <Text style={styles.text}>{agent.phone}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  }
  
  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "flex-end",
    },
    container: {
      backgroundColor: COLORS.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: "70%",
      padding: 16,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    title: {
      fontWeight: "700",
      fontSize: 16,
      color: COLORS.primary,
    },
    card: {
      flexDirection: "row",
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderColor: COLORS.light,
    },
    avatar: {
      width: 52,
      height: 52,
      borderRadius: 26,
      marginRight: 12,
    },
    nameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    name: {
      fontWeight: "700",
      color: COLORS.primary,
    },
    text: {
      color: COLORS.muted,
      fontSize: 13,
    },
  });
  