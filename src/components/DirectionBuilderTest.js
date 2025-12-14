//use route coordinates from another page and create moving polyline
import React, { useState, useEffect, useRef } from "react";
import MapView, { Marker, Polyline } from "react-native-maps";
import { StyleSheet, View, Text } from "react-native";
import "../../global.css";
import importedRouteCoordinates from "../../data/test.json";
const universityCoordinates = {
  latitude: 39.03128122161757,
  longitude: -84.46355023277029,
  latitudeDelta: 0.05,
  longitudeDelta: 0.02,
};
export default function DirectionBuilderTest() {
  const [routeCoordinates, setRouteCoordinates] = useState([
    ...importedRouteCoordinates,
  ]);
  const mapReference = useRef();
  const changeOrigin = () => {
    if (routeCoordinates.length > 1) {
      setRouteCoordinates(routeCoordinates.slice(1));
    }
  };
  useEffect(() => {
    const interval = setInterval(() => {
      changeOrigin();
    }, 1000);
    return () => clearInterval(interval);
  }, [routeCoordinates]);
  const destination = routeCoordinates[routeCoordinates.length - 1];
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
        <Marker coordinate={routeCoordinates[0]} title="Starting Point" />
        {destination && (
          <>
            <Marker coordinate={destination} title="Destination Point" />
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
