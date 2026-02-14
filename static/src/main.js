import { createScene } from './scene.js';
import { createBox } from './box.js';
import { setupControls } from './controls.js';

const { scene, camera, renderer, controls } = createScene();
const box = createBox(scene);

let direction = null;
setupControls(box, (dir) => {
  direction = dir;
});

// WebSocket
const socket = new WebSocket(`ws://${window.location.host}/ws`);

socket.onopen = () => {
  console.log("WebSocket connected");
};

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  direction = data.direction;
};

const MOVE_SPEED = 0.04;

function animate() {
  requestAnimationFrame(animate);

  if (direction === "w") box.position.y += MOVE_SPEED;
  if (direction === "s") box.position.y -= MOVE_SPEED;
  if (direction === "a") box.position.x -= MOVE_SPEED;
  if (direction === "d") box.position.x += MOVE_SPEED;

  controls.update();
  renderer.render(scene, camera);
}

animate();
