const video = document.getElementById('video');
const captureBtn = document.getElementById('capture-btn');
const nextFaceBtn = document.getElementById('next-face-btn');
const solveBtn = document.getElementById('solve-btn');
const currentFaceEl = document.getElementById('current-face');

const faces = ['Front', 'Back', 'Top', 'Bottom', 'Left', 'Right'];
let currentFaceIndex=0;

async function setupCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (error) {
        console.error("Error accessing webcam: ", error);
        alert("Could not access the webcam. Please allow camera access and try again.");
    }
}

captureBtn.addEventListener('click', () => {
    const face = faces[currentFaceIndex];
    alert(`Captured ${face} face! In a real implementation, this would process the image and update the cube.`);

    const preview = document.getElementById('${face.toLowerCase()}-preview');
    const squares = preview.getElementsByClassName('face-square');

    const colors = ['red', 'green', 'blue', 'yellow', 'orange', 'white', '#333'];

    for(let square of squares) {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        square.style.backgroundColor = randomColor;
    }

    if(currentFaceIndex == faces.length - 1) {
        solveBtn.disabled = false;
    }
});

nextFaceBtn.addEventListener('click', () => {
    currentFaceIndex = (currentFaceIndex + 1) % faces.length;
    currentFaceEl.textContent = faces[currentFaceIndex];
});

solveBtn.addEventListener('click', () => {
    alert("Solving the cube! In a real implementation, this would compute and display the solution.");
});

setupCamera();

function simulateCubes() {
    const cubes = document.querySelectorAll('.cube-wrapper');
    cubes.forEach(cube => {
        cube.innerHTML = '<div class="simulated-cube"></div>';
    });
}
simulateCubes();
