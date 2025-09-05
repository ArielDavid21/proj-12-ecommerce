import { View, Text, FlatList, Image, StyleSheet } from "react-native";

const products = [
    { id: "1", name: "Sneakers", price: "$50", image: "https://picsum.photos/100/100?random=1" },
    { id: "2", name: "Headphones", price: "$80", image: "https://picsum.photos/100/100?random=2" },
    { id: "3", name: "Backpack", price: "$40", image: "https://picsum.photos/100/100?random=3" },
    { id: "4", name: "Smartwatch", price: "$120", image: "https://picsum.photos/100/100?random=4" },
];

export default function Ecommerce() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍️ E-commerce Listing</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.price}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  image: { width: 60, height: 60, marginRight: 10 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "bold" },
});
