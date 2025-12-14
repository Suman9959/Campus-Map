import haversine from "haversine";

function findClosestExitEntryPoint(origin, destination) {
    if (
      !destination.exitEntryPoints ||
      destination.exitEntryPoints.length === 0
    ) {
      throw new Error("Destination must have an array of exitEntryPoints");
    }
  
    let closestPoint = null;
    let minDistance = Infinity;
  
    destination.exitEntryPoints.forEach((point) => {
      const distance = haversine(origin, point, { unit: "meter" }); // Calculate distance in meters
  
      if (distance < minDistance) {
        minDistance = distance;
        closestPoint = point;
      }
    });
  
    return closestPoint;
  }
export default findClosestExitEntryPoint;