import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const MyTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Get the icon name based on the route name or from options (if provided)
        const iconName = options.tabBarIcon
          ? options.tabBarIcon({ focused: isFocused, color: "gray", size: 26 })
          : null;

        return (
          <TouchableOpacity
            key={route.name}
            onPress={onPress}
            style={styles.tabButton}
          >
            {iconName}
            <Text style={[styles.label, isFocused && styles.activeLabel]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    paddingVertical: 10,
    borderTopWidth: 2,
    borderTopColor: "#ddd",
    height: 80,
  },
  tabButton: {
    alignItems: "center",
  },
  label: {
    fontSize: 14,
    color: "gray",
  },
  activeLabel: {
    color: "blue",
    fontWeight: "bold",
  },
});

export default MyTabBar;
