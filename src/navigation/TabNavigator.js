import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet } from "react-native";
import HomeScreen from "../screens/HomeScreen";
import FoodScreen from "../screens/FoodScreen";
import MyTabBar from "../components/MyTabBar";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import SportScreen from "../screens/SportScreen";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { BlurView } from "expo-blur";

const Tab = createBottomTabNavigator();
export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <MyTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ focused, size }) => (
            <AntDesign
              name="home"
              size={size}
              color={focused ? "blue" : "gray"}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Food"
        component={FoodScreen}
        options={{
          tabBarLabel: "Food",
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="fast-food-outline"
              size={size}
              color={focused ? "blue" : "gray"}
            />
          ),
        }}
      />
       <Tab.Screen
        name="Sports"
        component={SportScreen}
        options={{
          tabBarLabel: "Sports",
          tabBarIcon: ({ focused, size }) => (
            <MaterialCommunityIcons name="run" size={size} color={focused ? "blue":"gray"} />
          ),
        }}
      />
      
    </Tab.Navigator>
  );
}
