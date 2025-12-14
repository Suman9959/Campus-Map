import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import BottomTabNavigator from "./src/navigation/TabNavigator";
import { DataProvider } from "./src/contexts/DataContext";
import { DestinationLocationProvider } from "./src/contexts/LocationContext";
import { StatusBar } from "react-native";
import SportScreen from "./src/screens/SportScreen";
export default function App() {
  return (
    <>
    
    <SportScreen/>
      {/* <DataProvider>
        <DestinationLocationProvider>
          <NavigationContainer>
            <BottomTabNavigator />
          </NavigationContainer>
        </DestinationLocationProvider>
      </DataProvider> */}
    </>
  );
}
