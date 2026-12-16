// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/earth.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 200, width: 100, height: 220, speedX: -5 },
      { x: 400, width: 150, height: 300, speedX: -5 },
      { x: 650, width: 120, height: 260, speedX: -5 },
      { x: 900, width: 180, height: 340, speedX: -5 },
      { x: 1200, width: 130, height: 240, speedX: -5 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 300, width: 50, height: 150, speedX: -5 },
      { x: 750, width: 45, height: 135, speedX: -5 },
      { x: 1100, width: 55, height: 165, speedX: -5 },
    ],
  },
};