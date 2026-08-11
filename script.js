// ==========================================
// 1. Live Clock Logic
// ==========================================
function updateTime() {
  var currentTime = new Date().toLocaleString();
  var timeText = document.querySelector("#timeElement");
  if (timeText) {
    timeText.innerHTML = currentTime;
  }
}
setInterval(updateTime, 1000);
updateTime();


// ==========================================
// 2. Dragging Logic
// ==========================================
// We will use a more aggressive method to ensure it finds the window
function initDrag() {
  var myWindow = document.getElementById("welcome");
  if (myWindow) {
    dragElement(myWindow);
  } else {
    // If it fails, check the browser console (F12) for this error!
    console.error("Error: Could not find the window element.");
  }
}

// Run immediately in case HTML is already loaded
initDrag(); 
// And run again when the page finishes loading just to be safe
window.addEventListener('load', initDrag);

function dragElement(element) {
  var initialX = 0, initialY = 0, currentX = 0, currentY = 0;

  var header = document.getElementById(element.id + "header");
  
  // Clear any old event listeners just in case this runs twice
  if (header) {
    header.onmousedown = null; 
    header.onmousedown = startDragging;
  } else {
    element.onmousedown = null;
    element.onmousedown = startDragging;
  }

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = elementDrag; 
  }

  function elementDrag(e) { 
    e = e || window.event;
    e.preventDefault();
    
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
var welcomeScreen = document.querySelector("#welcome")
function closeWindow(element) {
  element.style.display = "none"
}
  function openWindow(element) {
  element.style.display = "flex"
}