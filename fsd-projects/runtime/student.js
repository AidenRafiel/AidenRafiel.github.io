function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
var moon = draw.bitmap("img/moon.png");
moon.x = 300;
moon.y = 200;
moon.scaleX = 10.0;
moon.scaleY = 10.0;
background.addChild(moon);
for (var i = 0; i < 100; i++) {
  var star = draw.circle(2, "white", "white", 0);
circle.x = canvasWidth * Math.random();
circle.y = groundY * Math.random();
background.addChild(circle);
}
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
var tree;
tree = draw.bitmap("img/tree.png");
tree.x = 250;
tree.y = groundY - 225;
background.addChild(tree);
tree.x = tree.x - 1;
if (tree.x < -200) {
  tree.x = canvasWidth;
}
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
for (var i = 0; i < 5; ++i) {
  var buildingHeight = 300;
  var building = draw.rect(75, buildingHeight, "LightGray", "Black", 1);
  building.x = 200 * i;
  building.y = groundY - buildingHeight;
  background.addChild(building);
  buildings.push(building);
}
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
