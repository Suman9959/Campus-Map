import * as turf from '@turf/turf';

export default function detectTurns(route, angleThreshold = 15) {
    let turns = [];

    for (let i = 1; i < route.length - 1; i++) {
        let prev = route[i - 1];
        let curr = route[i];
        let next = route[i + 1];

        // Compute bearings
        let bearing1 = turf.bearing(turf.point([prev.longitude, prev.latitude]), turf.point([curr.longitude, curr.latitude]));
        let bearing2 = turf.bearing(turf.point([curr.longitude, curr.latitude]), turf.point([next.longitude, next.latitude]));

        let angleDiff = bearing2 - bearing1;

        // Normalize angle difference to (-180, 180)
        if (angleDiff > 180) angleDiff -= 360;
        if (angleDiff < -180) angleDiff += 360;

        // Determine turn direction
        let turnDirection = null;
        if (angleDiff > angleThreshold) turnDirection = "Right Turn";
        if (angleDiff < -angleThreshold) turnDirection = "Left Turn";

        // Store only significant turns
        if (turnDirection) {
            turns.push({ location: curr, turn: turnDirection });
        }
    }

    return turns;
}