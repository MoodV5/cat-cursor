const cat = document.getElementById('cat');

let catX = window.innerWidth / 2;
let catY = window.innerHeight / 2;

let mouseX = catX;
let mouseY = catY;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('touchmove', (e) => {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
});

function animate() {
    const easing = 0.05;

    const dx = mouseX - catX;
    const dy = mouseY - catY;

    catX += dx * easing;
    catY += dy * easing;

    let scaleX = 1;
    if (dx > 0) {
        scaleX = -1;
    }

    cat.style.left = `${catX}px`;
    cat.style.top = `${catY}px`;
    
    cat.style.transform = `translate(-50%, -50%) scaleX(${scaleX})`;

    requestAnimationFrame(animate);
}

animate();
