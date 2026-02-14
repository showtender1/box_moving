export function setupControls(box, setDirection) {

  document.getElementById('up').onclick = () => setDirection("w");
  document.getElementById('down').onclick = () => setDirection("s");
  document.getElementById('left').onclick = () => setDirection("a");
  document.getElementById('right').onclick = () => setDirection("d");

}
