import { StatusBar } from "expo-status-bar";
import { Text, View, ScrollView } from "react-native";
import "../../global.css";
import Ionicons from "@expo/vector-icons/Ionicons";
// In this page the nearby places will be found from an algorithm that will take
// current location's coordinates and find the nearest three coordinates and will also calculate the
// distance from current location
function NearbyPlaces() {
  return (
    <View className="mt-20">
      <View className="flex flex-col gap-1 px-3 mt-2">
        <View className="flex p-3 bg-teal-500 rounded-t-lg">
          <Text className="font-bold text-2xl text-white">You are at</Text>
          <Text className="font-normal text-xl mb-5 text-white">
            University Center Bookstore
          </Text>
        </View>
        <View className="w-full h-20 bg-green-600 shadow-sm p-3">
          <View className="flex-row justify-between items-center">
            <Text className="font-semibold text-2xl text-white">
              Lucas Administrative Center
            </Text>
            <Ionicons name="walk" size={30} color="white" />
          </View>
          <Text className="text-white">5 min walk</Text>
        </View>
      </View>
    </View>
  );
}

export default NearbyPlaces;
