import React, { useState, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Keyboard,
} from "react-native";
import DirectionBuilder from "../components/DirectionsBuilder";
import SearchBar from "../components/SearchBar";
import { Feather } from "@expo/vector-icons";
import { Dimensions } from "react-native";
import DraggableView from "../components/Draggable";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSharedValue, withSpring } from "react-native-reanimated";

const DEVICE_HEIGHT = Dimensions.get("window").height;
const INITIAL_POSITION = 0.45 * DEVICE_HEIGHT;
const FOCUSED_POSITION = 0.1 * DEVICE_HEIGHT;

export default function HomeScreen() {
  const [showSearchButton, setShowSearchButton] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const searchBarY = useSharedValue(INITIAL_POSITION);
  const [searchBarIsFocused, setSearchBarIsFocused] = useState(false);
  
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
        searchBarY.value = withSpring(FOCUSED_POSITION);
      }
    );
    
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
        if (!searchBarIsFocused) {
          searchBarY.value = withSpring(INITIAL_POSITION);
        }
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [searchBarIsFocused]);
  
  const handleToggleSearch = (isSearchVisible) => {
    setShowSearchButton(isSearchVisible);
  };
  
  const handleSearchFocus = (isFocused) => {
    
    setSearchBarIsFocused(isFocused);
    
    if (isFocused) {
      searchBarY.value = withSpring(FOCUSED_POSITION);
    } else if (!keyboardVisible) {
      searchBarY.value = withSpring(INITIAL_POSITION);
    }
  };
  
  // This is the component that will be attached to the search bar
  const AttachedComponent = () => (
    <View style={styles.attachedComponent}>
    </View>
  );
  
  return (
    <View style={styles.container}>
      {/* Direction Builder (Takes full screen) */}
      <View style={styles.directionBuilder}>
        <DirectionBuilder />
      </View>
      
      {/* Search Button - Overlay on top */}
      {showSearchButton && (
        <View style={styles.searchButtonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleToggleSearch(false)}
          >
            <Feather name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      )}
      
      {/* Animated Search Bar with Attached Component */}
      {!showSearchButton && (
        <GestureHandlerRootView style={styles.gestureRoot}>
          <DraggableView
            initValue={{ x: 0, y: INITIAL_POSITION }}
            externalY={searchBarY}
            minHeight={0.05 * DEVICE_HEIGHT}
          >
            <View style={styles.searchContainer}>
              <SearchBar
                onFocusChange={handleSearchFocus}
                onToggleSearchChange={handleToggleSearch}
              />
              {/* The attached component will appear right below the search bar */}
              <AttachedComponent />
            </View>
          </DraggableView>
        </GestureHandlerRootView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: "#f8f8f8",
  },
  gestureRoot: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    pointerEvents: "box-none",
  },
  searchButtonContainer: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 20,
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 5,
  },
  directionBuilder: {
    position: "absolute",
    inset: 0,
    zIndex: 0,
  },
  // New styles for the container that holds both search bar and attached component
  searchContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    margin: 16,
  },
  // Styles for the attached component
  attachedComponent: {
    padding: 16,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  }
});