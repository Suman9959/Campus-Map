## Key Features of the App

### [1]. Searching Places Based on Services and Facilities
- **Search Bar**: Users will be able to search the service they want on campus. Let's say they are looking for Financial Aid, so they should be able to input Financial Aid in the search bar and the associated building will pop up in the view. ✅

- **Autocomplete**: We will have a lot of facilities around the campus so we need to build an autocomplete function that will help to find in which building this service will be and for each letter input it will suggest a building(Like google maps does for the places).  ✅
- **Data**:
  - Data will be stored in the JSON array. The JSON array will have list of buildings with their center coordinates and edge coordinates. Center coordinate will be used to locate the building and the edge coordinates will be used to draw the polygon that will cover the whole area of the building. ✅
  - The JSON array will also be used to feed into the autocomplete function which will read the services and suggest the buildings. ✅
  - Add exit points to each building and before mapping the direction find that exit point coordinate which is closest from the current location. ✅ 
### [2]. Locating the Current Position
- **Current Location**: Current location has been found using expo-location. Device will be asked for the permissions to access it's current location. This permission granting feature can be asked in the beginning of the app. ✅
### [3]. Direction
  - After we have current location and you have the destination location which will be calculated from [1] above we need to draw a direction line which will be done using the direction package that we have in react-native-maps with the use of polyline from mapview package. ✅

### [4]. Live Geo Location
  - Once the direction is mapped the user will be able to start the route for walking and then this will use the live location of movement and will show the user it's current position. Use npm packages for this. ✅
### [5]. Show Current Location in a View
  - Right below the map a view can be created which    will show the current location and the list of nearby locations where user might want to go. There will be around three locations. ❌ 
### [6] . Navigation ✅
- We will have four screens:
- Home screen which has map, search bar and the nearby location section.
- Food screen for various food locations.
- Important places for students screen(could be study tables, UCAP, Bookstore). 
### [7]. Navigation from Different Screens to Direction Buider
- Once we click a place either in food screen or in the sports screen, once the user clicks go button the direction context should set the direction context to that locations coordinate and the page should be navigated to the main home page. Which will always show the direction froom one place to another.
 ### [8]. Styling and Animating The App
 - Once all the javasctipt logics are working we will work on adding the interactivity to the app with the use of some animations. Expo lottie can be used to animate. ❌ 

 ### [9]. Problems  ❌ (Not solveed yet)
 - The main problem that we are facing right now updating the current location dynamically and updating that to the maps navigation. This has to be completed as soon as possible. 
 ### Solution: 
 - The main reason was goole maps was not able to draw the line quickly and before it drew a new origin was set by the useEffect hook now the route drawing is handled by the polyline.

### [10]. Need to develop interactive loaders ❌ 

### Main Funcitons to Develop.
- autocomplete() function that will help to get the building based on the services.✅
- direction drawing function ✅ 
- function to generate polygon ❌ 
- function to get current location(or can be replaced with usestate) ✅ 
- function to generate marker ✅
- when the user search a place they will be shown the summarized direction and then they will be asked to start and a modal will pop up that will show the live location and direction updated accordingly.