import * as THREE from 'https://esm.sh/three@0.160.0';

export function createBox(scene) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
  const box = new THREE.Mesh(geometry, material);

  scene.add(box);
  return box;
}
