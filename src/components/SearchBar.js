import React, { useState, useEffect, useContext } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  FlatList,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import autoCompleteService from "../utils/autoCompleteService";
import createServiceToBuildingMap from "../utils/serviceToBuildingMap";
import { LocationContext } from "../contexts/LocationContext";

//Search Bar component
const SearchBar = ({ onFocusChange, onToggleSearchChange}) => {
  const [searchText, setSearchText] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [autocompleteResults, setAutocompleteResults] = useState([]);
  const [serviceToBuildingMap, setServiceToBuildingMap] = useState(new Map());
  const { destination, setDestination } = useContext(LocationContext);
  // Initialize serviceToBuildingMap only once on component mount
  useEffect(() => {
    const map = createServiceToBuildingMap();
    setServiceToBuildingMap(map);
  }, []); // Empty dependency array ensures this runs only once

  const handleClear = () => {
    setSearchText("");
    setAutocompleteResults([]);
    setDestination(null);
  };

  const handleSearchInput = (text) => {
    setSearchText(text);
    setAutocompleteResults(autoCompleteService(text));
  };

  const handleSubmitSearch = (item) => {
    setSearchText("");
    setAutocompleteResults([]);
    setDestination(item);
    console.log("reached here");
    onToggleSearchChange(true);
    Keyboard.dismiss();
  };
  const handleFocus = () => {
    setIsFocused(true);
    onFocusChange(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    onFocusChange(false);
  };

  return (
    <View className={`px-2 py-1`}>
      {/* Main Search Bar */}
      <View
        className={`
          flex-row 
          items-center 
          bg-white 
          rounded-full 
          px-4 
          py-2
          shadow-sm
          border
          ${isFocused ? "border-blue-300" : "border-gray-200"}
        `}
      >
        {/* Search Icon */}
        <Feather
          name="search"
          size={20}
          color={isFocused ? "#059669" : "#9CA3AF"}
          style={{ marginRight: 8 }}
        />

        {/* Search Input */}
        <TextInput
          className="flex-1 text-base text-gray-700 h-10"
          placeholder="Search buildings, services..."
          placeholderTextColor="#9CA3AF"
          value={searchText}
          onChangeText={handleSearchInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {/* Clear Pressable */}
        {searchText !== "" && (
          <Pressable onPress={handleClear} className="p-2">
            <Feather name="x-circle" size={20} color="#9CA3AF" />
          </Pressable>
        )}
      </View>

      {/* Autocomplete Dropdown */}
      {isFocused && autocompleteResults.length > 0 && (
        <View className="bg-red-50 mt-2 rounded-lg shadow-sm">
          <Text className="px-4 py-2 text-sm font-medium text-gray-500">
            Search Results
          </Text>
          <FlatList
            data={autocompleteResults}
            keyExtractor={(item, index) => `${item.building}-${index}`}
            keyboardShouldPersistTaps="handled" // Ensures taps work even when keyboard is open
            renderItem={({ item }) => {
              // Format services to show with commas and ellipsis if too many
              const servicesText =
                item.services.length > 3
                  ? `${item.services.slice(0, 3).join(", ")}, ...`
                  : item.services.join(", ");

              return (
                <TouchableOpacity
                  className="flex-row items-center px-4 py-3 border-t border-gray-200"
                  onPress={() => {
                    setAutocompleteResults([]);
                    handleSubmitSearch(item);
                  }}
                >
                  <Feather
                    name="search"
                    size={16}
                    color="#9CA3AF"
                    style={{ marginRight: 12 }}
                  />
                  <View>
                    <Text className="text-gray-700 font-semibold">
                      {item.building}
                    </Text>
                    <Text
                      className="text-gray-700 text-sm mt-1"
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {servicesText}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      )}
    </View>
  );
};

export default SearchBar;