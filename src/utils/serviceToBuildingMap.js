import buildings from "../../data/buildings.json";

const createServiceToBuildingMap = () => {
    const map = new Map();
    buildings.forEach((building) => {
      building.services.forEach((service) => {
        const serviceLower = service.toLowerCase();
        if (!map.has(serviceLower)) {
          map.set(serviceLower, []);
        }
        map.get(serviceLower).push(building.name);
      });
    });
    return map;
  };
  export default createServiceToBuildingMap;