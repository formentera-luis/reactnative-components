import React from "react";
import { FlatList, Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const data = [
  {
    id: 1,
    itemName: "Neapolitan Style Pizza",
    description:
      "The 18th-century O.G. from Naples, Italy. Originally designed as affordable, quick street food for the city’s working class, it remains the gold standard for simple, authentic pizza.",
    price: "$18 – $24",
    image: require("@/assets/images/neapolitan.jpg"),
  },
  {
    id: 2,
    itemName: "Chicago Style Pizza",
    description:
      "A structural marvel that eats like a savory pie. Invented at Pizzeria Uno, it features a thick, high-edged crust with layers in reverse: mozzarella on the bottom, toppings in the middle, and crushed tomatoes on top.",
    price: "$24 – $34",
    image: require("@/assets/images/chicago.jpg"),
  },
  {
    id: 3,
    itemName: "New York Style Pizza",
    description:
      "America’s most famous regional export. Known for its massive, crispy slices that are meant to be folded, many enthusiasts believe its distinct flavor comes from the specific mineral content in New York’s tap water.",
    price: "$22 – $30",
    image: require("@/assets/images/newyork.jpg"),
  },
  {
    id: 4,
    itemName: "Sicilian Style Pizza",
    description:
      "A thick, square-cut powerhouse with pillowy dough and a crunchy exterior. To keep the crust from getting soggy, the cheese is often tucked underneath the sauce, resulting in a robust, hearty bite.",
    price: "$25 – $32",
    image: require("@/assets/images/sicilian.jpg"),
  },
  {
    id: 5,
    itemName: "Greek Style Pizza",
    description:
      "A hybrid style featuring a chewy, medium-thick crust. It’s cooked in heavily oiled pans, which essentially deep-fries the bottom of the dough for a unique, golden crunch that isn't quite deep-dish but isn't thin-crust either.",
    price: "$19 – $26",
    image: require("@/assets/images/greek.jpg"),
  },
  {
    id: 6,
    itemName: "California Style Pizza",
    description:
      "The anything goes pizza. Born in the late 70s by chefs Ed LaDou and Wolfgang Puck, this style replaced traditional toppings with innovative ingredients like mustard, pâté, and ricotta, eventually launching California Pizza Kitchen.",
    price: "$20 – $28",
    image: require("@/assets/images/california.jpg"),
  },
];

interface CardProp {
  itemName: String;
  description: String;
  price: String;
  image?: ImageSourcePropType;
}

const ItemCard = ({ itemName, description, price, image }: CardProp) => (
  <View style={styles.cardContainer}>
    {image && <Image source={image} style={styles.cardImage} />}
    <Text style={styles.cardTitle}>{itemName}</Text>
    <Text style={styles.cardDescription}>{description}</Text>
    <Text style={styles.cardPrice}>{price.toString()}</Text>
  </View>
);

const order = () => {
  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 10 }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text> Order Screen</Text>
      </View>
      <FlatList
        renderItem={({ item }) => <ItemCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        data={data}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: "100%",
    backgroundColor: "#bc3232",
    marginBottom: 20,
    padding: 20,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 20,
  },
  cardDescription: {fontStyle: 'italic',},
  cardPrice: { color: "#0be825", padding: 10 },
  
  cardImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
    resizeMode: "cover",  
}
});
export default order;
