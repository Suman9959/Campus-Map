import React, { useState, useEffect, useContext, useRef } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import { StyleSheet, View, Text, Platform } from "react-native";
import "../../global.css";
import MapViewDirections from "react-native-maps-directions";
import * as Device from "expo-device";
import { LocationContext } from "../contexts/LocationContext";
import { GOOGLE_MAPS_API_KEY } from "@env";
import findClosestExitEntryPoint from "../utils/findNearbyExitEntry";
import { getCurrentLocation } from "../utils/getCurrentLocation";
import detectTurns from "../utils/detectTurns";
import ModalWrapper from "./ModalWrapper";

const universityCoordinates = {
  latitude: 39.03128122161757,
  longitude: -84.46355023277029,
  latitudeDelta: 0.05,
  longitudeDelta: 0.02,
};
export default function DirectionBuilder() {
  const [closestDestination, setClosestDestination] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const { destination } = useContext(LocationContext);
  const [origin, setOrigin] = useState(null);
  const mapReference = useRef();
  const [routeCoordinates, setRouteCoordinates] = useState([]);

  // current location and origin are interchangable but not when the user is inside a building.
  // we will create a function to do the geofencing

  //get live location will use the asynchronous function getCurrentLocation to get the
  //user's current location coordinates
  const getLiveLocation = async () => {
    // console.log("get live location called"); // just to check if the set interval and use effect is working
    if (Platform.OS === "android" && !Device.isDevice) {
      setErrorMsg(
        "Oops, this will not work on Snack in an Android Emulator. Try it on your device!"
      );
      return;
    }
    const liveLocation = await getCurrentLocation();
    // setCurrentLocation(liveLocation);
    setOrigin({
      latitude: liveLocation.coords.latitude,
      longitude: liveLocation.coords.longitude,
    });
  };
  //this useeffect will call the getLiveLocation when the component is loaded first time
  useEffect(() => {
    getLiveLocation();
  }, []);

  //this will call the live location after every five seconds because user might have moved to different place
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     getLiveLocation();
  //   }, 5000);
  //   return () => clearInterval(interval);
  // }, []);

  //every building has different exit entry points so we find the one that is closest to the current location
  // this would have not been possible if we had only one coordinate for each building
  // this will run only when the user changes the destination either from search bar or clicking on
  // food places

  // use this useEffect to create the loader while loading the route for the first time
  useEffect(() => {
    if (destination) {
      console.log(destination);
      const newClosestDestination = findClosestExitEntryPoint(
        origin,
        destination
      );
      setClosestDestination(newClosestDestination);
    }
  }, [destination]);

  //see all the errors in the dev format now but handle later
  if (errorMsg) {
    return (
      <View style={styles.container}>
        <Text>{errorMsg}</Text>
      </View>
    );
  }

  // if somehow expo is not able to get the current location we can use a loader
  // for now just a text
  if (!origin) {
    return (
      <View style={styles.container}>
        <Text>Loading current location...</Text>
      </View>
    );
  }
  // display the view
  return (
    <View style={styles.container}>
      <MapView
        ref={mapReference}
        style={styles.map}
        initialRegion={{
          latitude: universityCoordinates.latitude,
          longitude: universityCoordinates.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.02,
        }}
        maxZoomLevel={18}
        minZoomLevel={14.6}
      >
        {/*show this only when the origin is defined */}
        {origin && <Marker coordinate={origin} title="Starting Point" />}
        {/*show this only when the origin and destination is defined because we are using 
        origin and closestDestination in the map view directions
        here origin will change every four seconds and the closest destination will change only when the 
        user changes the destination which is handled throughout the components through context api
        */}
        {origin && closestDestination && (
          <>
            <Marker coordinate={closestDestination} title="Destination Point" />
            <MapViewDirections
              origin={origin}
              destination={closestDestination}
              apikey={GOOGLE_MAPS_API_KEY}
              mode={"WALKING"}
              precision={"high"}
              optimizeWaypoints={true}
              onReady={(result) => {
                console.log("Reached on ready");
                setRouteCoordinates(result.coordinates);
                console.log(result.coordinates);
                console.log(detectTurns(result.coordinates));
                console.log("Total distance in km:", result.distance);
                console.log("Total time taken in min:", result.duration);
                mapReference.current.fitToCoordinates(result.coordinates, {
                  edgePadding: {
                    right: 30,
                    bottom: 30,
                    left: 30,
                    top: 30,
                  },
                });
              }}
              onError={(errorMessage) => {
                console.log("Error with MapViewDirections: ", errorMessage);
              }}
            />
            {/* Polyline to draw route */}
            {routeCoordinates.length > 0 && (
              <Polyline
                coordinates={routeCoordinates}
                strokeWidth={8}
                strokeColor="#8B4513"
              />
            )}
          </>
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "green",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  infoWindow: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "white",
    padding: 16,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  infoWindowTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
