import { useState, useRef, useEffect, useContext } from "react";
// import {
//   Text,
//   View,
//   Button,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from "react-native";
import MapView, { Marker } from "react-native-maps";
import "../../global.css";
import { Image } from "expo-image";
import { foodPlaces } from "../../data/foodPlaces";
import ModalWrapper from "../components/ModalWrapper";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { LocationContext } from "../contexts/LocationContext";
import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { DataContext } from "../contexts/DataContext";
export default function FoodScreen() {
  // const [selectedFood, setSelectedFood] = useState(null);
  // const mapRef = useRef(null);
  // const {destination, setDestination} = useContext(LocationContext);
  // const navigation = useNavigation();

  // useEffect(() => {
  //   if (mapRef.current && selectedFood.coordinate) {
  //     mapRef.current.fitToCoordinates([selectedFood.coordinate], {
  //       edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
  //       animated: true,
  //     });
  //   }
  // }, [selectedFood]);
  // const handleGoButton = (newDestination) =>{
  //   setDestination({"exitEntryPoints": newDestination});
  //   console.log(newDestination);
  //   navigation.navigate('Home')
  //   setSelectedFood(null)

  // }

  const { foodPlaces, loading, error } = useContext(DataContext);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }
  return (
    // <>
    //   <View className="bg-white flex-1">
    //     <View className="flex flex-row mt-10 p-5 gap-5">
    //       <Text className="text-3xl font-bold">Food on Campus</Text>
    //     </View>

    //     <View className="mt-5 flex flex-row flex-wrap gap-3 justify-center">
    //       {foodPlaces.map((food) => (
    //         <TouchableOpacity
    //           key={food.id}
    //           className="w-3/12 h-36 rounded-2xl  p-3"
    //           onPress={() => setSelectedFood(food)}
    //         >
    //           <Image
    //             style={{ width: "100%", height: "100%" }}
    //             source="https://storage.cloud.google.com/campus_map_bucket1/images/foodPlaces/qdoba/Qdoba.png"
    //             contentFit="contain"
    //             transition={1000}
    //           />
    //         </TouchableOpacity>
    //       ))}
    //     </View>
    //     {/* If a food is selected, a modal will pop up showing the location of the food, menu and a go button that will show the direction to
    //     and from the current location of the user */}
    //     {selectedFood && (
    //       <ModalWrapper visible={true} onClose={() => setSelectedFood(null)}>
    //         <View className="flex items-end mt-10">
    //           <EvilIcons
    //             name="close"
    //             size={30}
    //             color="black"
    //             onPress={() => setSelectedFood(null)}
    //           />
    //         </View>
    //         <View className="flex items-start p-5 gap-2">
    //           <MapView
    //             style={styles.map}
    //             initialRegion={{
    //               latitude: selectedFood.coordinate.latitude,
    //               longitude: selectedFood.coordinate.longitude,
    //               latitudeDelta: 0.005,
    //               longitudeDelta: 0.005,
    //             }}
    //           >
    //             <Marker
    //               coordinate={selectedFood.coordinate}
    //               title={selectedFood.building}
    //             />
    //           </MapView>
    //           <View className="flex flex-row items-end">
    //             <EvilIcons name="location" size={20} color="gray" />
    //             <Text className="">{selectedFood.building}</Text>
    //           </View>
    //           <Image
    //             style={{ width: "20%", height: "15%" }}
    //             source={selectedFood.source}
    //             contentFit="contain"
    //             transition={1500}
    //           />
    //           <Text className="p-3 text-2xl font-semibold">Menu</Text>
    //           <View style={styles.menuContainer}>
    //             {selectedFood.menu.map((menuItem, index) => (
    //               <View key={index} style={styles.menuItem}>
    //                 <Image
    //                   style={styles.menuItemImage}
    //                   source={menuItem.menuItemImage}
    //                   contentFit="contain"
    //                   transition={1500}
    //                 />
    //                 <Text style={styles.menuItemText}>{menuItem.name}</Text>
    //               </View>
    //             ))}
    //           </View>
    //         </View>
    //         <View className="flex-row justify-center">
    //           <TouchableOpacity
    //             style={styles.goButton}
    //             onPress={() =>
    //               handleGoButton(selectedFood.exitEntryPoints)}
    //           >
    //             <Text style={styles.buttonText}>Go</Text>
    //             <FontAwesome6 name="location-arrow" size={24} color="black" />
    //           </TouchableOpacity>
    //         </View>
    //       </ModalWrapper>
    //     )}
    //   </View>
    // </>

    <View style={styles.container}>
      <Text style={styles.title}>Food Places</Text>
      <FlatList
        data={foodPlaces}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.building}>{item.building}</Text>
          </View>
        )}
      />
    </View>
  );
}
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "green",
//   },
//   map: {
//     width: "100%",
//     height: 200,
//     marginTop: 10,
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   menuContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 10,
//     justifyContent: "flex-start",
//   },
//   menuItem: {
//     width: 100,
//     alignItems: "center",
//     margin: 5,
//   },
//   menuItemImage: {
//     backgroundColor: "whitesmoke",
//     width: "100%",
//     height: 100,
//     borderRadius: 20,
//   },
//   menuItemText: {
//     marginTop: 3,
//     fontSize: 15,
//     textAlign: "center",
//     color: "black",
//   },
//   goButton: {
//     gap: 10,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     borderRadius: 10,
//     width: 50,
//     height: 50,
//   },
//   buttonText: {
//     color: "black",
//     fontSize: 20,
//   },
// });
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  building: {
    fontSize: 14,
    color: "#666",
  },
  errorText: {
    color: "red",
    fontSize: 16,
  },
});
