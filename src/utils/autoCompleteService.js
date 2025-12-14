import buildings from "../../data/buildings.json";
// Function to perform autocomplete search
function autoCompleteService(query) {
  if (!query) return []; // Return empty array if there's no query
  const results = [];
  const lowerQuery = query.toLowerCase();

  // Iterate over each building
  buildings.forEach((building) => {
    const matchingServices = building.services.filter((service) =>
      service.toLowerCase().includes(lowerQuery)
    );

    // If there are matching services, add the building and services to the results
    if (matchingServices.length > 0) {
      results.push({ building: building.name, services: matchingServices, exitEntryPoints: building.exitEntryPoints });
    }
  });

  return results;
}
export default autoCompleteService;
