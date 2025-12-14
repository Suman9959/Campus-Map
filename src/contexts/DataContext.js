import React, { createContext, useState, useEffect } from 'react';
import { fetchFoodPlacesData } from '../utils/fetchAllData';
import { saveData, loadData } from '../utils/storage';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [foodPlaces, setFoodPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if data is already cached
        const cachedData = await loadData('foodPlaces');

        if (cachedData) {
          setFoodPlaces(cachedData); // Use cached data
        } else {
          // Fetch fresh data from Firebase
          const data = await fetchFoodPlacesData();
          setFoodPlaces(data);

          // Cache the data
          await saveData('foodPlaces', data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ foodPlaces, loading, error }}>
      {children}
    </DataContext.Provider>
  );
};