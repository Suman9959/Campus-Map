import React, { createContext, useState } from 'react';

// Create the context
export const LocationContext = createContext();

// Create the provider component
export const DestinationLocationProvider = ({ children }) => {
  const [destination, setDestination] = useState(null);
// the children components that are wrapped inside the LocationContext in the app.js file will
// have access to the origin and destination value and can also update them
  return (
    <LocationContext.Provider value={{ destination, setDestination }}>
      {children} 
    </LocationContext.Provider>
  );
};
