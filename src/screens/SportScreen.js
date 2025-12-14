// import { useState } from "react";
// import {
//   Text,
//   View,
//   Button,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
// } from "react-native";
// import "../../global.css";
// import { Image } from "expo-image";
// import { sportPlaces } from "../../data/sportsPlaces";
// import ModalWrapper from "../components/ModalWrapper";
// import EvilIcons from "@expo/vector-icons/EvilIcons";
// import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
// import testImage from "../../assets/sportImages/basketball.jpg";
// const universityCoordinates = {
//   latitude: 39.03128122161757,
//   longitude: -84.46355023277029,
//   latitudeDelta: 0.05,
//   longitudeDelta: 0.02,
// };
// export default function SportScreen() {
//   const [selectedSport, setSelectedSport] = useState(null);
//   return (
//     <>
//       <View style={styles.container}>
//         // Create two text fields inside a view: one bold and another normal
//         <View className="flex items-start p-5 mt-16 bg-blue- ">
//           <Text className="text-3xl font-bold text-slate-100">Sports Places</Text>
//           <Text className="text-lg text-slate-100 ">Find your perfect sport to play on campus</Text>
//         </View>
//         {selectedSport && (
//           <ModalWrapper visible={true} onClose={() => setSelectedSport(null)}>
//             <View className="flex items-end mt-10">
//               <EvilIcons
//                 name="close"
//                 size={30}
//                 color="black"
//                 onPress={() => setSelectedSport(null)}
//               />
//             </View>
//             <View className="flex items-start p-5 gap-2">
//               <Image style={styles.map} source={selectedSport.source} />
//               <View className="flex flex-row items-end">
//                 <EvilIcons name="location" size={20} color="gray" />
//                 <Text className="">{selectedSport.building}</Text>
//               </View>
//               <Text className="p-3 text-2xl font-semibold">Sports</Text>
//               <View style={styles.menuContainer}>
//                 {selectedSport.sport.map((sportItem, index) => (
//                   <View key={index} style={styles.menuItem}>
//                     <Image
//                       style={styles.menuItemImage}
//                       source={sportItem.sportItemImage}
//                       contentFit="contain"
//                       transition={1500}
//                     />
//                     <Text style={styles.menuItemText}>{sportItem.name}</Text>
//                   </View>
//                 ))}
//               </View>
//             </View>
//             <View className="flex-row justify-center">
//               <TouchableOpacity
//                 style={styles.goButton}
//                 onPress={() => alert("Button Pressed!")}
//               >
//                 <Text style={styles.buttonText}>Go</Text>
//                 <FontAwesome6 name="location-arrow" size={24} color="black" />
//               </TouchableOpacity>
//             </View>
//           </ModalWrapper>
//         )}
//       </View>
//     </>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "white",
//   },
//   header: {
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 10,
//     backgroundColor: "white",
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
//     height: "100%",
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
//   scrollView: {
//     marginTop: 20,
//   },
//   contentContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 12,
//     justifyContent: "center",
//   },
// });
import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TextInput } from 'react-native';

const sportsFacilities = [
  {
    id: '1',
    name: 'Main Football Field',
    rating: '4.2',
    reviews: '126',
    open: '8:00 AM - 8:00 PM',
    distance: '0.8 miles away',
    sports: ['Football', 'Soccer'],
    image: 'https://example.com/football.jpg', // Add image URL
  },
  {
    id: '2',
    name: 'Indoor Basketball Court',
    rating: '4.8',
    reviews: '203',
    open: '9:00 AM - 10:00 PM',
    distance: '1.2 miles away',
    sports: ['Basketball', 'Volleyball'],
    image: 'https://example.com/basketball.jpg', // Add image URL
  },
  {
    id: '3',
    name: 'Swimming Complex',
    rating: '4.4',
    reviews: '98',
    open: '7:00 AM - 9:00 PM',
    distance: '1.5 miles away',
    sports: ['Swimming', 'Diving'],
    image: 'https://example.com/swimming.jpg', // Add image URL
  },
];

const FacilityItem = ({ name, rating, reviews, open, distance, sports, image }) => (
  <View style={styles.facilityItem}>
    <View style={styles.imageContainer}>
      <Image source={{ uri: image }} style={styles.facilityImage} />
    </View>
    <View style={styles.detailsContainer}>
      <Text style={styles.facilityName}>{name}</Text>
      <Text style={styles.facilityRating}>★★★★★ {rating} ({reviews} reviews)</Text>
      <Text style={styles.facilityOpen}>Open: {open}</Text>
      <Text style={styles.facilityDistance}>{distance}</Text>
      <View style={styles.sportsContainer}>
        {sports.map((sport, index) => (
          <Text key={index} style={styles.sport}>{sport}</Text>
        ))}
      </View>
    </View>
  </View>
);

const SportScreen= () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sports Places</Text>
      <Text style={styles.subHeader}>Find your perfect spot to play</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search for sports facilities..."
        placeholderTextColor="#888"
      />
      <FlatList
        data={sportsFacilities}
        renderItem={({ item }) => (
          <FacilityItem
            name={item.name}
            rating={item.rating}
            reviews={item.reviews}
            open={item.open}
            distance={item.distance}
            sports={item.sports}
            image={item.image}
          />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f4f8',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 20,
  },
  searchBar: {
    height: 50,
    borderColor: '#3498db',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#ffffff',
    fontSize: 16,
    color: '#2c3e50',
  },
  facilityItem: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  imageContainer: {
    marginRight: 15,
    width: 100,
    height: 100,
    borderRadius: 10,
    overflow: 'hidden',
  },
  facilityImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  detailsContainer: {
    flex: 1,
  },
  facilityName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2980b9',
    marginBottom: 5,
  },
  facilityRating: {
    fontSize: 16,
    color: '#f39c12',
    marginBottom: 5,
  },
  facilityOpen: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  facilityDistance: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
  },
  sportsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sport: {
    fontSize: 14,
    color: '#3498db',
    backgroundColor: '#e8f4f8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginRight: 10,
    marginBottom: 5,
  },
});

export default SportScreen;