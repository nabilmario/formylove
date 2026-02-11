// Array of background images (add more images as needed - tambah banyak gambar untuk variasi lebih)
// Tambahkan gambar potret atau landscape Anda di sini. Contoh: campur potret dan landscape untuk kurangi blur.
const backgroundImages = [
    'images/baru.png',  // Gambar kedua (ganti dengan path asli)
    'images/jersey.jpg',
    'images/111.jpg',
    'images/yuna3.jpeg',    // Gambar ketiga
    'images/yuna4.jpeg',         // Tambah gambar ke-4 (misal landscape untuk kurangi blur)
    'images/yuna5.jpeg',         // Tambah gambar ke-5
    'images/yun.jpeg',
    
    // Lanjutkan sebanyak yang Anda punya...
];


    const backgroundPositions = [
    'top',        // Untuk lucu.jpg (geser atas)
    'center',     // Untuk another_image.jpg (tengah)
    // Tambah sesuai jumlah gambar...
]

let currentImageIndex = 0;

// Function to change background image
function changeBackground() {
    document.body.style.backgroundImage = `url(${backgroundImages[currentImageIndex]})`;
    currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
}

// Set initial background
changeBackground();

// Change background every 3 seconds (adjust as needed)
setInterval(changeBackground, 3000);

// Create hearts effect
function createHearts() {
    const hearts = document.querySelector('.hearts');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHearts, 300);

// Move "No" button function
function moveButton(button) {
    const x = Math.random() * (window.innerWidth - button.offsetWidth);
    const y = Math.random() * (window.innerHeight - button.offsetHeight);
    
    button.style.position = 'absolute';
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
}

// Navigation functions
function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
    triggerConfetti();
}

function goToStep3() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.add('active');
    triggerConfetti();
}

function finalStep() {
    document.getElementById('step3').classList.remove('active');
    document.querySelector('.final-message').style.display = 'block';
    document.querySelector('.facebook-btn').style.display = 'inline-block';
    triggerConfetti();
    
    // Additional confetti for the final celebration
    setTimeout(() => triggerConfetti(), 500);
    setTimeout(() => triggerConfetti(), 1000);
    setTimeout(() => triggerConfetti(), 1500);
}

function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}