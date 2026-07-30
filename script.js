const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("#bg"),
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

camera.position.z = 3;

// Earth
const earthGeometry = new THREE.SphereGeometry(1, 64, 64);

const earthMaterial = new THREE.MeshStandardMaterial({
    color: 0x2266ff
});

const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

// Light
const light = new THREE.PointLight(0xffffff, 3);
light.position.set(5, 3, 5);
scene.add(light);

// Ambient Light
scene.add(new THREE.AmbientLight(0x404040, 2));

// Stars
const starGeometry = new THREE.BufferGeometry();
const starCount = 3000;

const starVertices = [];

for (let i = 0; i < starCount; i++) {
    starVertices.push(
        (Math.random() - 0.5) * 300,
        (Math.random() - 0.5) * 300,
        (Math.random() - 0.5) * 300
    );
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starVertices, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.15
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Animation
function animate() {

    requestAnimationFrame(animate);

    earth.rotation.y += 0.003;

    renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});