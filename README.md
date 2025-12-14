## Key Components to Develop

### 1. Interactive Campus Map
- **Purpose**: Display a detailed, zoomable map of the university with labeled buildings and markers.
- **Details**: Use **Mapbox**(something similar) for displaying an interactive map with customized styles that align with the app’s look and feel.
- **Features**:
  - Markers for each building.
  - Tap functionality on markers to display details about the building, such as name, departments, and available services.

### 2. Search and Service-Based Navigation
- **Purpose**: Allow users to find buildings based on their needs (e.g., “financial aid” or “library”).
- **Implementation**:
  - Add a search bar for users to input queries related to services.
  - Tag each building with relevant keywords (e.g., “financial aid,” “counseling”).
  - Implement a filtering feature that returns relevant buildings based on the query.
  - Display search results as a list with options to select a destination for navigation.

### 3. Augmented Reality (AR) Navigation
- **Purpose**: Provide AR-based directions to help users reach their selected building on campus.
- **Setup**:
  - Integrate **ARKit** (for iOS) and **ARCore** (for Android) to enable augmented directions.
  - When a user selects a destination, enable AR mode to display directional arrows and guides toward the building.
- **Features**:
  - Display real-time AR arrows overlayed on the user’s camera feed.
  - Use surface and plane detection to anchor virtual guides that match the real-world layout.
  
### 4. Real-Time Routing and Updates
- **Purpose**: Offer real-time route guidance with notifications for changes, such as temporary building closures.
- **Implementation**:
  - Use **Mapbox** for route generation and Mapbox’s routing API to calculate and display paths.
  - Integrate **WebSocket** for real-time updates, ensuring users get immediate notifications about any route changes.
  - Option for users to choose between map view and AR view.
