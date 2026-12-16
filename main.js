
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ==========================================
// SCENE
// ==========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02040b);

// CAMERA
const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 65, 85);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

document.getElementById("scene").appendChild(renderer.domElement);

// ==========================================
// CONTROLS
// ==========================================

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.04;
controls.minDistance = 5;
controls.maxDistance = 140;
controls.maxPolarAngle = Math.PI / 2.05;

// ==========================================
// LIGHTING
// ==========================================

scene.add(new THREE.AmbientLight(0xffffff, 0.45));

const sunlight = new THREE.PointLight(0xffffff, 1800, 250);
sunlight.position.set(0, 0, 0);
scene.add(sunlight);

// ==========================================
// TEXTURES
// ==========================================

const loader = new THREE.TextureLoader();

function loadTexture(name, fallback = () => {}) {
    const texture = loader.load(
        `./textures/${name}`,
        undefined,
        undefined,
        () => { console.warn("Could not load texture:", name); fallback(); }
    );

    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

// ==========================================
// SUN
// ==========================================

const sun = new THREE.Mesh(
    new THREE.SphereGeometry(3, 64, 64),
    new THREE.MeshBasicMaterial({
        map: loadTexture("2k_sun.jpg", () => {sun.material.map=null;sun.material.color.setHex(0xffb13b);sun.material.needsUpdate=true;})
    })
);

scene.add(sun);

const sunGlow = new THREE.Mesh(
    new THREE.SphereGeometry(4.1, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0xff9b32,
        transparent: true,
        opacity: 0.18,
        side: THREE.BackSide,
        depthWrite: false
    })
);

scene.add(sunGlow);

// ==========================================
// PLANET DATA
// ==========================================

const planetData = [
    {
        name: "Mercury",
        size: 0.45,
        distance: 6,
        speed: 0.045,
        texture: "2k_mercury.jpg",
        description: "Mercury is the smallest planet in our Solar System and the closest to the Sun. It represents curiosity and the first steps toward knowledge."
    },
    {
        name: "Venus",
        size: 0.8,
        distance: 10,
        speed: 0.032,
        texture: "2k_venus_surface.jpg",
        description: "Venus is known for its thick atmosphere and extreme temperatures. It represents challenges and determination."
    },
    {
        name: "Earth",
        size: 0.9,
        distance: 15,
        speed: 0.025,
        texture: "2k_earth_daymap.jpg",
        description: "Earth is our home, the only known planet with life. It represents my background, experiences, and education."
    },
    {
        name: "Mars",
        size: 0.65,
        distance: 20,
        speed: 0.020,
        texture: "2k_mars.jpg",
        description: "Mars is the red planet. It represents ambition, courage, and exploring unfamiliar paths."
    },
    {
        name: "Jupiter",
        size: 2,
        distance: 27,
        speed: 0.012,
        texture: "2k_jupiter.jpg",
        description: "Jupiter is the largest planet in the Solar System. It represents big ambitions and future goals."
    },
    {
        name: "Saturn",
        size: 1.6,
        distance: 35,
        speed: 0.009,
        texture: "2k_saturn.jpg",
        description: "Saturn is famous for its beautiful rings. It represents patience and consistency."
    },
    {
        name: "Uranus",
        size: 1.2,
        distance: 43,
        speed: 0.007,
        texture: "2k_uranus.jpg",
        description: "Uranus has a unique rotation. It represents independent thinking and creativity."
    },
    {
        name: "Neptune",
        size: 1.2,
        distance: 51,
        speed: 0.005,
        texture: "2k_neptune.jpg",
        description: "Neptune is a distant blue planet. It represents long-term dreams and endless possibilities."
    }
];

const planets = [];

// ==========================================
// ORBIT PATHS
// ==========================================

function createOrbit(radius) {
    const orbit = new THREE.Mesh(
        new THREE.RingGeometry(
            radius - 0.025,
            radius + 0.025,
            180
        ),
        new THREE.MeshBasicMaterial({
            color: 0x52617c,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.35
        })
    );

    orbit.rotation.x = -Math.PI / 2;
    scene.add(orbit);
}

planetData.forEach(data => createOrbit(data.distance));

// ==========================================
// CREATE PLANETS
// ==========================================

planetData.forEach(data => {

    const material = new THREE.MeshStandardMaterial({
        map: loadTexture(data.texture, () => {material.map=null;material.color.setHex(({Mercury:0xaaa49b,Venus:0xe5b77c,Earth:0x287bd5,Mars:0xc65d3a,Jupiter:0xd5ad83,Saturn:0xd8c49b,Uranus:0x8bd1d8,Neptune:0x4169d8})[data.name]);material.needsUpdate=true;}),
        roughness: 0.9,
        metalness: 0
    });

    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(data.size, 64, 64),
        material
    );

    scene.add(mesh);

    // Atmosphere
    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(data.size * 1.12, 48, 48),
        new THREE.MeshBasicMaterial({
            color:
                data.name === "Earth" ? 0x398bff :
                data.name === "Neptune" ? 0x315dff :
                data.name === "Uranus" ? 0x79d9e8 :
                0xc4b9a7,
            transparent: true,
            opacity: 0.07,
            side: THREE.BackSide,
            depthWrite: false
        })
    );

    mesh.add(atmosphere);

    // Invisible larger click target.
    // Makes small planets easier to select.
    const clickTarget = new THREE.Mesh(
        new THREE.SphereGeometry(data.size * 1.55, 24, 24),
        new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            colorWrite: false,
            depthWrite: false
        })
    );

    mesh.add(clickTarget);

    planets.push({
        mesh,
        name: data.name,
        description: data.description,
        distance: data.distance,
        size: data.size,
        angle: (planets.length * 2.39996 + 0.8) % (Math.PI * 2),
        speed: data.speed
    });
});

// ==========================================
// EARTH CLOUDS
// ==========================================

const earth = planets.find(p => p.name === "Earth");

const clouds = new THREE.Mesh(
    new THREE.SphereGeometry(0.925, 64, 64),
    new THREE.MeshStandardMaterial({
        map: loadTexture("2k_earth_clouds.jpg", () => {clouds.visible=false;}),
        transparent: true,
        opacity: 0.3,
        depthWrite: false
    })
);

earth.mesh.add(clouds);

// ==========================================
// SATURN RINGS
// ==========================================

// Use multiple solid transparent bands.
// These do not depend on the external ring texture.

const saturn = planets.find(p => p.name === "Saturn");

const ringGroup = new THREE.Group();

// Ring bands: inner radius, outer radius, color, opacity
const ringBands = [
    [1.85, 2.05, 0x8d7962, 0.75],
    [2.08, 2.30, 0xc4ad88, 0.85],
    [2.32, 2.55, 0x796a59, 0.70],
    [2.57, 2.85, 0xd0b995, 0.85],
    [2.87, 3.15, 0x9b856a, 0.75],
    [3.17, 3.30, 0x655747, 0.55]
];

ringBands.forEach(([inner, outer, color, opacity]) => {

    const band = new THREE.Mesh(
        new THREE.RingGeometry(inner, outer, 160),
        new THREE.MeshBasicMaterial({
            color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity,
            depthWrite: false
        })
    );

    ringGroup.add(band);
});

// Tilt the ring plane.
ringGroup.rotation.x = -Math.PI / 2 + 0.28;

saturn.mesh.add(ringGroup);

// ==========================================
// BACKGROUND STARS
// ==========================================

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];

for (let i = 0; i < 3000; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 150,
        (Math.random() - 0.5) * 250
    );
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.16,
        transparent: true,
        opacity: 0.8
    })
);

scene.add(stars);

// ==========================================
// FLOATING PARTICLES
// ==========================================

const particleCount = 700;
const particleGeometry = new THREE.BufferGeometry();
const particlePositions = [];
const particleSpeeds = [];

for (let i = 0; i < particleCount; i++) {
    particlePositions.push(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 45,
        (Math.random() - 0.5) * 120
    );

    particleSpeeds.push(0.005 + Math.random() * 0.018);
}

particleGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(particlePositions, 3)
);

const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
        color: 0x8dbbff,
        size: 0.2,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    })
);

scene.add(particles);

// ==========================================
// CLICK AND ZOOM
// ==========================================

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const bodies = [{name:"Sun", mesh:sun, size:3}, ...planets];
let targetCameraPosition = null;
let targetLookAt = new THREE.Vector3(0,0,0);
let focusedBody = null;
let zoomOffset = null;
let pointerStart = null;

// Click only when the pointer has not moved (dragging rotates the scene).
renderer.domElement.addEventListener("pointerdown", e => {
    pointerStart = {x:e.clientX,y:e.clientY};
});
renderer.domElement.addEventListener("pointerup", e => {
    if(!pointerStart || Math.hypot(e.clientX-pointerStart.x,e.clientY-pointerStart.y)>7) return;
    if(!document.getElementById("portfolio-panel").hidden) return;
    const rect=renderer.domElement.getBoundingClientRect();
    mouse.x=((e.clientX-rect.left)/rect.width)*2-1;
    mouse.y=-((e.clientY-rect.top)/rect.height)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(bodies.map(p=>p.mesh),true);
    if(!hits.length) return;
    let object=hits[0].object;
    while(object&&!bodies.some(p=>p.mesh===object)) object=object.parent;
    const selected=bodies.find(p=>p.mesh===object);
    if(selected) window.dispatchEvent(new CustomEvent("portfolio:select",{detail:selected.name}));
});

const systemCamera = new THREE.Vector3(0,65,85);
function fitSystemCamera(){
    const factor = Math.max(1, 1.05 / camera.aspect);
    return systemCamera.clone().multiplyScalar(factor);
}
camera.position.copy(fitSystemCamera());
controls.maxDistance = Math.max(170,fitSystemCamera().length()*1.25);

window.addEventListener("portfolio:focus", e=>{
    const selected=bodies.find(p=>p.name===e.detail);
    controls.enabled=false;
    if(!selected){
        focusedBody=null;
        zoomOffset=null;
        camera.clearViewOffset();
        targetCameraPosition=fitSystemCamera();
        targetLookAt.set(0,0,0);
        return;
    }
    focusedBody=selected;
    const direction=camera.position.clone().sub(selected.mesh.position).normalize();
    if(direction.lengthSq()<0.01) direction.set(0,0.6,1).normalize();
    const distance=Math.max(6, selected.size*5.2);
    zoomOffset=direction.multiplyScalar(distance);
    // Keep the selected planet visible in the left half when the section is open.
    if(selected.name!=="Sun" && window.innerWidth>850){
        camera.setViewOffset(window.innerWidth,window.innerHeight,window.innerWidth*.20,0,window.innerWidth,window.innerHeight);
    }else camera.clearViewOffset();
    targetCameraPosition=selected.mesh.position.clone().add(zoomOffset);
    targetLookAt.copy(selected.mesh.position);
});

// ==========================================
// ANIMATION
// ==========================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Planet movement
    planets.forEach(planet => {

        if (planet !== focusedBody) planet.angle += planet.speed * 0.002;

        planet.mesh.position.x =
            Math.cos(planet.angle) * planet.distance;

        planet.mesh.position.z =
            Math.sin(planet.angle) * planet.distance;

        planet.mesh.rotation.y += 0.004;
    });

    // Clouds
    clouds.rotation.y += 0.0008;

    // Saturn rings
    ringGroup.rotation.z += 0.0003;

    // Sun glow
    const pulse = 1 + Math.sin(elapsed * 1.5) * 0.035;
    sunGlow.scale.setScalar(pulse);

    // Stars
    stars.rotation.y += 0.00004;

    // Floating particles
    const positions = particleGeometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {

        positions[i * 3 + 1] += particleSpeeds[i];

        if (positions[i * 3 + 1] > 25) {
            positions[i * 3 + 1] = -25;
        }
    }

    particleGeometry.attributes.position.needsUpdate = true;

    // Smooth camera movement
    if (targetCameraPosition) {

        camera.position.lerp(targetCameraPosition, 0.035);
        controls.target.lerp(targetLookAt, 0.035);

        if (
            camera.position.distanceTo(targetCameraPosition) < 0.15
        ) {
            camera.position.copy(targetCameraPosition);
            controls.target.copy(targetLookAt);

            targetCameraPosition = null;
            controls.enabled = focusedBody === null;
        }
    }

    controls.update();
    renderer.render(scene, camera);
}

animate();

// ==========================================
// RESIZE
// ==========================================

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.clearViewOffset();
    if (focusedBody && focusedBody.name !== "Sun" && window.innerWidth > 850) {
        camera.setViewOffset(window.innerWidth,window.innerHeight,window.innerWidth*.20,0,window.innerWidth,window.innerHeight);
    }
    camera.updateProjectionMatrix();
    controls.maxDistance = Math.max(170,fitSystemCamera().length()*1.25);
    if (!focusedBody) {
        targetCameraPosition = fitSystemCamera();
        targetLookAt.set(0,0,0);
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
});
