import { ref, getDownloadURL } from 'firebase/storage';
import { storage } from '../../firebaseConfig';

// Fetch the foodplaces.json file from Firebase Storage
export const fetchFoodPlacesData = async () => {
  try {
    const fileRef = ref(storage, 'places/foodplaces.json'); // Path to your JSON file in Firebase Storage
    const url = await getDownloadURL(fileRef);

    // Fetch the JSON data from the URL
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching food places data:', error);
    throw error;
  }
};