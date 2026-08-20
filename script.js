/* THE OUR EARTH — Complete Button & Interaction Script */

const canvas = document.getElementById("bg");

if (typeof THREE === "undefined") {
    console.error("Three.js is not loaded. Make sure three.min.js is loaded before script.js.");
} else {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        5000
    );

    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const clock = new THREE.Clock();

    const loadingManager = new THREE.LoadingManager();

    const loader = new THREE.TextureLoader(loadingManager);

    const TEXTURES = {
        earthDay:
            "assets/textures/earth_day_eastern_hemisphere.jpg",

        earthNight:
            "assets/textures/earth_night_eastern_hemisphere.jpg",

        moon:
            "assets/textures/moon.jpg",

        sun:
            "assets/textures/sun.jpg"
    };

    const SETTINGS = {
        earthRadius: 2,

        moonRadius: 0.55,

        moonDistance: 5,

        earthRotationSpeed: 0.0015,

        moonRotationSpeed: 0.001,

        moonOrbitSpeed: 0.0025
    };

    let earth;
    let atmosphere;
    let moon;
    let sun;
    let stars;

    const earthSystem =
        new THREE.Group();

    scene.add(earthSystem);


    /* =========================================================
       EARTH
    ========================================================= */

    const earthDayTexture =
        loader.load(TEXTURES.earthDay);

    const earthNightTexture =
        loader.load(TEXTURES.earthNight);

    if (THREE.SRGBColorSpace) {

        earthDayTexture.colorSpace =
            THREE.SRGBColorSpace;

        earthNightTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const earthGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius,
            128,
            128
        );

    const earthMaterial =
        new THREE.MeshStandardMaterial({

            map: earthDayTexture,

            emissiveMap:
                earthNightTexture,

            emissive: 0xffffff,

            emissiveIntensity: 0.18,

            roughness: 1,

            metalness: 0

        });

    earth =
        new THREE.Mesh(
            earthGeometry,
            earthMaterial
        );

    earth.castShadow = true;

    earth.receiveShadow = true;

    earth.rotation.z =
        THREE.MathUtils.degToRad(23.5);

    earthSystem.add(earth);


    /* =========================================================
       ATMOSPHERE
    ========================================================= */

    const atmosphereGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius + 0.08,
            128,
            128
        );

    const atmosphereMaterial =
        new THREE.MeshPhongMaterial({

            color: 0x66ccff,

            transparent: true,

            opacity: 0.22,

            blending:
                THREE.AdditiveBlending,

            side:
                THREE.DoubleSide,

            depthWrite: false

        });

    atmosphere =
        new THREE.Mesh(
            atmosphereGeometry,
            atmosphereMaterial
        );

    earthSystem.add(atmosphere);


    /* =========================================================
       SUN
    ========================================================= */

    const sunTexture =
        loader.load(TEXTURES.sun);

    if (THREE.SRGBColorSpace) {

        sunTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const sunGeometry =
        new THREE.SphereGeometry(
            0.55,
            64,
            64
        );

    const sunMaterial =
        new THREE.MeshBasicMaterial({

            map: sunTexture,

            color: 0xffffff

        });

    sun =
        new THREE.Mesh(
            sunGeometry,
            sunMaterial
        );

    sun.position.set(
        -12,
        2,
        -6
    );

    scene.add(sun);


    const sunGlow =
        new THREE.PointLight(
            0xffffff,
            3,
            100
        );

    sun.add(sunGlow);


    const sunLight =
        new THREE.DirectionalLight(
            0xffffff,
            3
        );

    sunLight.position.copy(
        sun.position
    );

    scene.add(sunLight);


    const ambientLight =
        new THREE.AmbientLight(
            0x404040,
            0.5
        );

    scene.add(ambientLight);


    /* =========================================================
       MOON
    ========================================================= */

    const moonTexture =
        loader.load(TEXTURES.moon);

    if (THREE.SRGBColorSpace) {

        moonTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const moonGeometry =
        new THREE.SphereGeometry(
            SETTINGS.moonRadius,
            64,
            64
        );

    const moonMaterial =
        new THREE.MeshStandardMaterial({

            map: moonTexture,

            roughness: 1,

            metalness: 0

        });


    const moonOrbit =
        new THREE.Group();

    earthSystem.add(moonOrbit);


    moon =
        new THREE.Mesh(
            moonGeometry,
            moonMaterial
        );

    moon.position.set(
        SETTINGS.moonDistance,
        0,
        0
    );

    moon.castShadow = true;

    moon.receiveShadow = true;

    moonOrbit.add(moon);


    /* =========================================================
       STARS
    ========================================================= */

    const starGeometry =
        new THREE.BufferGeometry();

    const starVertices = [];

    const starCount = 3000;

    for (
        let i = 0;
        i < starCount;
        i++
    ) {

        const x =
            (Math.random() - 0.5) * 2000;

        const y =
            (Math.random() - 0.5) * 2000;

        const z =
            (Math.random() - 0.5) * 2000;

        starVertices.push(
            x,
            y,
            z
        );

    }

    starGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(
            starVertices,
            3
        )

    );


    const starMaterial =
        new THREE.PointsMaterial({

            color: 0xffffff,

            size: 1.2,

            sizeAttenuation: true

        });


    stars =
        new THREE.Points(
            starGeometry,
            starMaterial
        );

    scene.add(stars);


    /* =========================================================
       CAMERA CONTROLS
    ========================================================= */

    const CAMERA = {

        zoom: 1,

        targetZoom: 1,

        minZoom: 0.8,

        maxZoom: 2.2,

        speed: 0.05

    };


    function zoomIn() {

        CAMERA.targetZoom =
            Math.min(
                CAMERA.targetZoom + 0.2,
                CAMERA.maxZoom
            );

    }


    function zoomOut() {

        CAMERA.targetZoom =
            Math.max(
                CAMERA.targetZoom - 0.2,
                CAMERA.minZoom
            );

    }


    function updateCamera() {

        CAMERA.zoom +=
            (
                CAMERA.targetZoom -
                CAMERA.zoom
            ) * CAMERA.speed;

        camera.position.z =
            8 / CAMERA.zoom;

    }


    /* =========================================================
       EXPLORE EARTH
    ========================================================= */

    let exploring = false;


    function startExploration() {

        if (exploring) return;

        exploring = true;

        CAMERA.targetZoom = 1.45;

        const hero =
            document.querySelector(".hero");

        if (hero) {

            hero.style.transition =
                "opacity 1s ease";

            hero.style.opacity =
                "0";

            setTimeout(
                function () {

                    hero.style.display =
                        "none";

                },
                1000
            );

        }

        const timeline =
            document.getElementById(
                "timeline"
            );

        if (timeline) {

            timeline.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       AUDIO
    ========================================================= */

    window.backgroundMusic =
        new Audio(
            "assets/audio/background.mp3"
        );

    window.ambientSound =
        new Audio(
            "assets/audio/ambient.mp3"
        );

    window.clickSound =
        new Audio(
            "assets/audio/click.mp3"
        );


    backgroundMusic.loop = true;

    backgroundMusic.volume = 0.5;

    backgroundMusic.preload = "auto";


    ambientSound.loop = true;

    ambientSound.volume = 0.25;

    ambientSound.preload = "auto";


    clickSound.volume = 0.6;

    clickSound.preload = "auto";


    function playBackgroundMusic() {

        backgroundMusic
            .play()
            .catch(
                function () {}
            );

    }


    function pauseBackgroundMusic() {

        backgroundMusic.pause();

    }


    function stopBackgroundMusic() {

        backgroundMusic.pause();

        backgroundMusic.currentTime =
            0;

    }


    function playAmbientSound() {

        ambientSound
            .play()
            .catch(
                function () {}
            );

    }


    function stopAmbientSound() {

        ambientSound.pause();

        ambientSound.currentTime =
            0;

    }


    function playClickSound() {

        clickSound.currentTime =
            0;

        clickSound
            .play()
            .catch(
                function () {}
            );

    }


    function toggleMute() {

        const newState =
            !backgroundMusic.muted;

        backgroundMusic.muted =
            newState;

        ambientSound.muted =
            newState;

        clickSound.muted =
            newState;

    }


    /* =========================================================
       TIMELINE DATA
    ========================================================= */

    const stageData = {

        earth: {

            title:
                "🌍 Birth of Earth",

            text:
                "About 4.54 billion years ago, Earth formed from material surrounding the young Sun. The early Earth was extremely hot and volcanic."

        },


        moon: {

            title:
                "🌙 Formation of the Moon",

            text:
                "A giant collision involving the young Earth is one leading explanation for the formation of our Moon."

        },


        dinosaurs: {

            title:
                "🦖 Age of Dinosaurs",

            text:
                "During the Mesozoic Era, dinosaurs became an important part of Earth's ecosystems. The era included the Triassic, Jurassic, and Cretaceous periods."

        },


        ice: {

            title:
                "🧊 Ice Ages",

            text:
                "Earth experienced periods when large areas of land were covered by ice sheets. Earth's climate changed repeatedly throughout its long history."

        },


        civilization: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        civilizations: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        modern: {

            title:
                "🌎 Modern Earth",

            text:
                "Today Earth is home to billions of people and an enormous variety of life."

        }

    };


    function openStage(stage) {

        const data =
            stageData[stage];

        if (!data) {

            console.warn(
                "Unknown stage:",
                stage
            );

            return;

        }


        const stagePanel =
            document.getElementById(
                "stagePanel"
            );

        const stageTitle =
            document.getElementById(
                "stageTitle"
            );

        const stageText =
            document.getElementById(
                "stageText"
            );


        if (stageTitle) {

            stageTitle.textContent =
                data.title;

        }


        if (stageText) {

            stageText.textContent =
                data.text;

        }


        if (stagePanel) {

            stagePanel.classList.add(
                "active"
            );

        }

    }


    function closeStage() {

        const panel =
            document.getElementById(
                "stagePanel"
            );

        if (panel) {

            panel.classList.remove(
                "active"
            );

        }

    }


    /* =========================================================
       SURPRISE
    ========================================================= */

    const surpriseFacts = [

        "🌍 Earth is about 4.54 billion years old.",

        "🌙 The Moon is Earth's natural satellite.",

        "💧 Most of Earth's surface is covered by water.",

        "🦖 Dinosaurs lived on Earth for millions of years.",

        "🌋 Earth is still geologically active today.",

        "⭐ Earth is one of eight planets in our Solar System."

    ];


    function showSurprise() {

        const output =
            document.getElementById(
                "surpriseText"
            );

        if (!output) return;


        const fact =
            surpriseFacts[
                Math.floor(
                    Math.random() *
                    surpriseFacts.length
                )
            ];


        output.textContent =
            fact;


        const surprise =
            document.getElementById(
                "surprise"
            );

        if (surprise) {

            surprise.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       BUTTONS
    ========================================================= */

    const exploreBtn =
        document.getElementById(
            "exploreBtn"
        );

    if (exploreBtn) {

        exploreBtn.addEventListener(
            "click",
            startExploration
        );

    }


    const zoomInBtn =
        document.getElementById(
            "zoomInBtn"
        );

    if (zoomInBtn) {

        zoomInBtn.addEventListener(
            "click",
            zoomIn
        );

    }


    const zoomOutBtn =
        document.getElementById(
            "zoomOutBtn"
        );

    if (zoomOutBtn) {

        zoomOutBtn.addEventListener(
            "click",
            zoomOut
        );

    }


    const timelineBtn =
        document.getElementById(
            "timelineBtn"
        );

    if (timelineBtn) {

        timelineBtn.addEventListener(
            "click",
            function () {

                const timeline =
                    document.getElementById(
                        "timeline"
                    );

                if (timeline) {

                    timeline.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }


    const surpriseBtn =
        document.getElementById(
            "surpriseBtn"
        );

    if (surpriseBtn) {

        surpriseBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const surpriseFactBtn =
        document.getElementById(
            "surpriseFactBtn"
        );

    if (surpriseFactBtn) {

        surpriseFactBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const audioPlayBtn =
        document.getElementById(
            "audioPlayBtn"
        );

    if (audioPlayBtn) {

        audioPlayBtn.addEventListener(
            "click",
            function () {

                playBackgroundMusic();

                playAmbientSound();

            }
        );

    }


    const audioPauseBtn =
        document.getElementById(
            "audioPauseBtn"
        );

    if (audioPauseBtn) {

        audioPauseBtn.addEventListener(
            "click",
            function () {

                pauseBackgroundMusic();

                stopAmbientSound();

            }
        );

    }


    const audioMuteBtn =
        document.getElementById(
            "audioMuteBtn"
        );

    if (audioMuteBtn) {

        audioMuteBtn.addEventListener(
            "click",
            toggleMute
        );

    }


    const closeHistoryBtn =
        document.getElementById(
            "closeHistoryBtn"
        );

    if (closeHistoryBtn) {

        closeHistoryBtn.addEventListener(
            "click",
            function () {

                const historyDisplay =
                    document.getElementById(
                        "historyDisplay"
                    );

                if (historyDisplay) {

                    historyDisplay.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    /* =========================================================
       EXPLORE STAGE BUTTONS
    ========================================================= */

    document
        .querySelectorAll(
            ".stage-btn, .explore-stage-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();

                        const stage =
                            button.dataset.stage;

                        openStage(stage);

                    }
                );

            }
        );


    /* =========================================================
       CLOSE STAGE
    ========================================================= */

    const closeStageBtn =
        document.getElementById(
            "closeStage"
        );

    if (closeStageBtn) {

        closeStageBtn.addEventListener(
            "click",
            closeStage
        );

    }


    const stagePanel =
        document.getElementById(
            "stagePanel"
        );

    if (stagePanel) {

        stagePanel.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    stagePanel
                ) {

                    closeStage();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                "Escape"
            ) {

                closeStage();

            }

        }
    );


    /* =========================================================
       GLOBAL BUTTON SOUND
    ========================================================= */

    document.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "button"
                );

            if (!button) return;

            playClickSound();

        }
    );


    /* =========================================================
       FIRST USER INTERACTION AUDIO
    ========================================================= */

    let audioStarted =
        false;


    function startAudioAfterInteraction() {

        if (audioStarted) return;

        audioStarted = true;

        playBackgroundMusic();

        playAmbientSound();

        document.removeEventListener(
            "click",
            startAudioAfterInteraction
        );

    }


    document.addEventListener(
        "click",
        startAudioAfterInteraction
    );


    /* =========================================================
       PERFORMANCE
    ========================================================= */

    const PERFORMANCE = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentPerformance =
        PERFORMANCE.BALANCED;


    function applyPerformance(mode) {

        currentPerformance =
            mode;


        if (
            mode ===
            PERFORMANCE.LOW
        ) {

            renderer.setPixelRatio(1);

        }


        else if (
            mode ===
            PERFORMANCE.ULTRA
        ) {

            renderer.setPixelRatio(
                window.devicePixelRatio ||
                1
            );

        }


        else {

            renderer.setPixelRatio(
                Math.min(
                    window.devicePixelRatio ||
                    1,
                    2
                )
            );

        }

    }


    applyPerformance(
        PERFORMANCE.BALANCED
    );


    /* =========================================================
       GRAPHICS
    ========================================================= */

    const GRAPHICS = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentGraphics =
        GRAPHICS.BALANCED;


    function applyGraphics(mode) {

        currentGraphics =
            mode;


        if (!stars) return;


        if (
            mode ===
            GRAPHICS.LOW
        ) {

            renderer.shadowMap.enabled =
                false;

            stars.material.size =
                0.8;

        }


        else if (
            mode ===
            GRAPHICS.ULTRA
        ) {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.6;

        }


        else {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.2;

        }

    }


    applyGraphics(
        GRAPHICS.BALANCED
    );


    /* =========================================================
       VR MODE
    ========================================================= */

    let vrMode = false;


    function toggleVRMode() {

        vrMode =
            !vrMode;


        document.body.classList.toggle(
            "vr-mode",
            vrMode
        );


        console.log(
            vrMode
                ? "🥽 VR MODE ENABLED"
                : "❌ VR MODE DISABLED"
        );

    }


    window.toggleVRMode =
        toggleVRMode;


    /* =========================================================
       RESIZE
    ========================================================= */

    function resizeRenderer() {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();


        renderer.setSize(
            window.innerWidth,
            window.innerHeight,
            false
        );


        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio ||
                1,
                2
            )
        );

    }


    window.addEventListener(
        "resize",
        resizeRenderer
    );


    /* =========================================================
       ANIMATION
    ========================================================= */

    function animate() {

        requestAnimationFrame(
            animate
        );


        if (earth) {

            earth.rotation.y +=
                SETTINGS.earthRotationSpeed;

        }


        if (atmosphere) {

            atmosphere.rotation.y +=
                SETTINGS.earthRotationSpeed *
                0.65;


            atmosphere.material.opacity =
                0.20 +
                Math.sin(
                    clock.getElapsedTime() *
                    2
                ) *
                0.02;

        }


        if (moon) {

            moon.rotation.y +=
                SETTINGS.moonRotationSpeed;

        }


        if (moonOrbit) {

            moonOrbit.rotation.y +=
                SETTINGS.moonOrbitSpeed;

        }


        if (sun) {

            sun.rotation.y +=
                0.001;

        }


        if (stars) {

            stars.rotation.y +=
                0.00008;

            stars.rotation.x +=
                0.00002;

        }


        updateCamera();


        renderer.render(
            scene,
            camera
        );

    }


    loadingManager.onLoad =
        function () {

            const loading =
                document.getElementById(
                    "loading"
                );

            if (loading) {

                loading.style.display =
                    "none";

            }

        };


    resizeRenderer();

    animate();


    console.log(
        "🌍 THE OUR EARTH — Complete script loaded successfully."
    );

} /* THE OUR EARTH — Complete Button & Interaction Script */

const canvas = document.getElementById("bg");

if (typeof THREE === "undefined") {
    console.error("Three.js is not loaded. Make sure three.min.js is loaded before script.js.");
} else {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        5000
    );

    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const clock = new THREE.Clock();

    const loadingManager = new THREE.LoadingManager();

    const loader = new THREE.TextureLoader(loadingManager);

    const TEXTURES = {
        earthDay:
            "assets/textures/earth_day_eastern_hemisphere.jpg",

        earthNight:
            "assets/textures/earth_night_eastern_hemisphere.jpg",

        moon:
            "assets/textures/moon.jpg",

        sun:
            "assets/textures/sun.jpg"
    };

    const SETTINGS = {
        earthRadius: 2,

        moonRadius: 0.55,

        moonDistance: 5,

        earthRotationSpeed: 0.0015,

        moonRotationSpeed: 0.001,

        moonOrbitSpeed: 0.0025
    };

    let earth;
    let atmosphere;
    let moon;
    let sun;
    let stars;

    const earthSystem =
        new THREE.Group();

    scene.add(earthSystem);


    /* =========================================================
       EARTH
    ========================================================= */

    const earthDayTexture =
        loader.load(TEXTURES.earthDay);

    const earthNightTexture =
        loader.load(TEXTURES.earthNight);

    if (THREE.SRGBColorSpace) {

        earthDayTexture.colorSpace =
            THREE.SRGBColorSpace;

        earthNightTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const earthGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius,
            128,
            128
        );

    const earthMaterial =
        new THREE.MeshStandardMaterial({

            map: earthDayTexture,

            emissiveMap:
                earthNightTexture,

            emissive: 0xffffff,

            emissiveIntensity: 0.18,

            roughness: 1,

            metalness: 0

        });

    earth =
        new THREE.Mesh(
            earthGeometry,
            earthMaterial
        );

    earth.castShadow = true;

    earth.receiveShadow = true;

    earth.rotation.z =
        THREE.MathUtils.degToRad(23.5);

    earthSystem.add(earth);


    /* =========================================================
       ATMOSPHERE
    ========================================================= */

    const atmosphereGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius + 0.08,
            128,
            128
        );

    const atmosphereMaterial =
        new THREE.MeshPhongMaterial({

            color: 0x66ccff,

            transparent: true,

            opacity: 0.22,

            blending:
                THREE.AdditiveBlending,

            side:
                THREE.DoubleSide,

            depthWrite: false

        });

    atmosphere =
        new THREE.Mesh(
            atmosphereGeometry,
            atmosphereMaterial
        );

    earthSystem.add(atmosphere);


    /* =========================================================
       SUN
    ========================================================= */

    const sunTexture =
        loader.load(TEXTURES.sun);

    if (THREE.SRGBColorSpace) {

        sunTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const sunGeometry =
        new THREE.SphereGeometry(
            0.55,
            64,
            64
        );

    const sunMaterial =
        new THREE.MeshBasicMaterial({

            map: sunTexture,

            color: 0xffffff

        });

    sun =
        new THREE.Mesh(
            sunGeometry,
            sunMaterial
        );

    sun.position.set(
        -12,
        2,
        -6
    );

    scene.add(sun);


    const sunGlow =
        new THREE.PointLight(
            0xffffff,
            3,
            100
        );

    sun.add(sunGlow);


    const sunLight =
        new THREE.DirectionalLight(
            0xffffff,
            3
        );

    sunLight.position.copy(
        sun.position
    );

    scene.add(sunLight);


    const ambientLight =
        new THREE.AmbientLight(
            0x404040,
            0.5
        );

    scene.add(ambientLight);


    /* =========================================================
       MOON
    ========================================================= */

    const moonTexture =
        loader.load(TEXTURES.moon);

    if (THREE.SRGBColorSpace) {

        moonTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const moonGeometry =
        new THREE.SphereGeometry(
            SETTINGS.moonRadius,
            64,
            64
        );

    const moonMaterial =
        new THREE.MeshStandardMaterial({

            map: moonTexture,

            roughness: 1,

            metalness: 0

        });


    const moonOrbit =
        new THREE.Group();

    earthSystem.add(moonOrbit);


    moon =
        new THREE.Mesh(
            moonGeometry,
            moonMaterial
        );

    moon.position.set(
        SETTINGS.moonDistance,
        0,
        0
    );

    moon.castShadow = true;

    moon.receiveShadow = true;

    moonOrbit.add(moon);


    /* =========================================================
       STARS
    ========================================================= */

    const starGeometry =
        new THREE.BufferGeometry();

    const starVertices = [];

    const starCount = 3000;

    for (
        let i = 0;
        i < starCount;
        i++
    ) {

        const x =
            (Math.random() - 0.5) * 2000;

        const y =
            (Math.random() - 0.5) * 2000;

        const z =
            (Math.random() - 0.5) * 2000;

        starVertices.push(
            x,
            y,
            z
        );

    }

    starGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(
            starVertices,
            3
        )

    );


    const starMaterial =
        new THREE.PointsMaterial({

            color: 0xffffff,

            size: 1.2,

            sizeAttenuation: true

        });


    stars =
        new THREE.Points(
            starGeometry,
            starMaterial
        );

    scene.add(stars);


    /* =========================================================
       CAMERA CONTROLS
    ========================================================= */

    const CAMERA = {

        zoom: 1,

        targetZoom: 1,

        minZoom: 0.8,

        maxZoom: 2.2,

        speed: 0.05

    };


    function zoomIn() {

        CAMERA.targetZoom =
            Math.min(
                CAMERA.targetZoom + 0.2,
                CAMERA.maxZoom
            );

    }


    function zoomOut() {

        CAMERA.targetZoom =
            Math.max(
                CAMERA.targetZoom - 0.2,
                CAMERA.minZoom
            );

    }


    function updateCamera() {

        CAMERA.zoom +=
            (
                CAMERA.targetZoom -
                CAMERA.zoom
            ) * CAMERA.speed;

        camera.position.z =
            8 / CAMERA.zoom;

    }


    /* =========================================================
       EXPLORE EARTH
    ========================================================= */

    let exploring = false;


    function startExploration() {

        if (exploring) return;

        exploring = true;

        CAMERA.targetZoom = 1.45;

        const hero =
            document.querySelector(".hero");

        if (hero) {

            hero.style.transition =
                "opacity 1s ease";

            hero.style.opacity =
                "0";

            setTimeout(
                function () {

                    hero.style.display =
                        "none";

                },
                1000
            );

        }

        const timeline =
            document.getElementById(
                "timeline"
            );

        if (timeline) {

            timeline.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       AUDIO
    ========================================================= */

    window.backgroundMusic =
        new Audio(
            "assets/audio/background.mp3"
        );

    window.ambientSound =
        new Audio(
            "assets/audio/ambient.mp3"
        );

    window.clickSound =
        new Audio(
            "assets/audio/click.mp3"
        );


    backgroundMusic.loop = true;

    backgroundMusic.volume = 0.5;

    backgroundMusic.preload = "auto";


    ambientSound.loop = true;

    ambientSound.volume = 0.25;

    ambientSound.preload = "auto";


    clickSound.volume = 0.6;

    clickSound.preload = "auto";


    function playBackgroundMusic() {

        backgroundMusic
            .play()
            .catch(
                function () {}
            );

    }


    function pauseBackgroundMusic() {

        backgroundMusic.pause();

    }


    function stopBackgroundMusic() {

        backgroundMusic.pause();

        backgroundMusic.currentTime =
            0;

    }


    function playAmbientSound() {

        ambientSound
            .play()
            .catch(
                function () {}
            );

    }


    function stopAmbientSound() {

        ambientSound.pause();

        ambientSound.currentTime =
            0;

    }


    function playClickSound() {

        clickSound.currentTime =
            0;

        clickSound
            .play()
            .catch(
                function () {}
            );

    }


    function toggleMute() {

        const newState =
            !backgroundMusic.muted;

        backgroundMusic.muted =
            newState;

        ambientSound.muted =
            newState;

        clickSound.muted =
            newState;

    }


    /* =========================================================
       TIMELINE DATA
    ========================================================= */

    const stageData = {

        earth: {

            title:
                "🌍 Birth of Earth",

            text:
                "About 4.54 billion years ago, Earth formed from material surrounding the young Sun. The early Earth was extremely hot and volcanic."

        },


        moon: {

            title:
                "🌙 Formation of the Moon",

            text:
                "A giant collision involving the young Earth is one leading explanation for the formation of our Moon."

        },


        dinosaurs: {

            title:
                "🦖 Age of Dinosaurs",

            text:
                "During the Mesozoic Era, dinosaurs became an important part of Earth's ecosystems. The era included the Triassic, Jurassic, and Cretaceous periods."

        },


        ice: {

            title:
                "🧊 Ice Ages",

            text:
                "Earth experienced periods when large areas of land were covered by ice sheets. Earth's climate changed repeatedly throughout its long history."

        },


        civilization: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        civilizations: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        modern: {

            title:
                "🌎 Modern Earth",

            text:
                "Today Earth is home to billions of people and an enormous variety of life."

        }

    };


    function openStage(stage) {

        const data =
            stageData[stage];

        if (!data) {

            console.warn(
                "Unknown stage:",
                stage
            );

            return;

        }


        const stagePanel =
            document.getElementById(
                "stagePanel"
            );

        const stageTitle =
            document.getElementById(
                "stageTitle"
            );

        const stageText =
            document.getElementById(
                "stageText"
            );


        if (stageTitle) {

            stageTitle.textContent =
                data.title;

        }


        if (stageText) {

            stageText.textContent =
                data.text;

        }


        if (stagePanel) {

            stagePanel.classList.add(
                "active"
            );

        }

    }


    function closeStage() {

        const panel =
            document.getElementById(
                "stagePanel"
            );

        if (panel) {

            panel.classList.remove(
                "active"
            );

        }

    }


    /* =========================================================
       SURPRISE
    ========================================================= */

    const surpriseFacts = [

        "🌍 Earth is about 4.54 billion years old.",

        "🌙 The Moon is Earth's natural satellite.",

        "💧 Most of Earth's surface is covered by water.",

        "🦖 Dinosaurs lived on Earth for millions of years.",

        "🌋 Earth is still geologically active today.",

        "⭐ Earth is one of eight planets in our Solar System."

    ];


    function showSurprise() {

        const output =
            document.getElementById(
                "surpriseText"
            );

        if (!output) return;


        const fact =
            surpriseFacts[
                Math.floor(
                    Math.random() *
                    surpriseFacts.length
                )
            ];


        output.textContent =
            fact;


        const surprise =
            document.getElementById(
                "surprise"
            );

        if (surprise) {

            surprise.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       BUTTONS
    ========================================================= */

    const exploreBtn =
        document.getElementById(
            "exploreBtn"
        );

    if (exploreBtn) {

        exploreBtn.addEventListener(
            "click",
            startExploration
        );

    }


    const zoomInBtn =
        document.getElementById(
            "zoomInBtn"
        );

    if (zoomInBtn) {

        zoomInBtn.addEventListener(
            "click",
            zoomIn
        );

    }


    const zoomOutBtn =
        document.getElementById(
            "zoomOutBtn"
        );

    if (zoomOutBtn) {

        zoomOutBtn.addEventListener(
            "click",
            zoomOut
        );

    }


    const timelineBtn =
        document.getElementById(
            "timelineBtn"
        );

    if (timelineBtn) {

        timelineBtn.addEventListener(
            "click",
            function () {

                const timeline =
                    document.getElementById(
                        "timeline"
                    );

                if (timeline) {

                    timeline.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }


    const surpriseBtn =
        document.getElementById(
            "surpriseBtn"
        );

    if (surpriseBtn) {

        surpriseBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const surpriseFactBtn =
        document.getElementById(
            "surpriseFactBtn"
        );

    if (surpriseFactBtn) {

        surpriseFactBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const audioPlayBtn =
        document.getElementById(
            "audioPlayBtn"
        );

    if (audioPlayBtn) {

        audioPlayBtn.addEventListener(
            "click",
            function () {

                playBackgroundMusic();

                playAmbientSound();

            }
        );

    }


    const audioPauseBtn =
        document.getElementById(
            "audioPauseBtn"
        );

    if (audioPauseBtn) {

        audioPauseBtn.addEventListener(
            "click",
            function () {

                pauseBackgroundMusic();

                stopAmbientSound();

            }
        );

    }


    const audioMuteBtn =
        document.getElementById(
            "audioMuteBtn"
        );

    if (audioMuteBtn) {

        audioMuteBtn.addEventListener(
            "click",
            toggleMute
        );

    }


    const closeHistoryBtn =
        document.getElementById(
            "closeHistoryBtn"
        );

    if (closeHistoryBtn) {

        closeHistoryBtn.addEventListener(
            "click",
            function () {

                const historyDisplay =
                    document.getElementById(
                        "historyDisplay"
                    );

                if (historyDisplay) {

                    historyDisplay.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    /* =========================================================
       EXPLORE STAGE BUTTONS
    ========================================================= */

    document
        .querySelectorAll(
            ".stage-btn, .explore-stage-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();

                        const stage =
                            button.dataset.stage;

                        openStage(stage);

                    }
                );

            }
        );


    /* =========================================================
       CLOSE STAGE
    ========================================================= */

    const closeStageBtn =
        document.getElementById(
            "closeStage"
        );

    if (closeStageBtn) {

        closeStageBtn.addEventListener(
            "click",
            closeStage
        );

    }


    const stagePanel =
        document.getElementById(
            "stagePanel"
        );

    if (stagePanel) {

        stagePanel.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    stagePanel
                ) {

                    closeStage();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                "Escape"
            ) {

                closeStage();

            }

        }
    );


    /* =========================================================
       GLOBAL BUTTON SOUND
    ========================================================= */

    document.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "button"
                );

            if (!button) return;

            playClickSound();

        }
    );


    /* =========================================================
       FIRST USER INTERACTION AUDIO
    ========================================================= */

    let audioStarted =
        false;


    function startAudioAfterInteraction() {

        if (audioStarted) return;

        audioStarted = true;

        playBackgroundMusic();

        playAmbientSound();

        document.removeEventListener(
            "click",
            startAudioAfterInteraction
        );

    }


    document.addEventListener(
        "click",
        startAudioAfterInteraction
    );


    /* =========================================================
       PERFORMANCE
    ========================================================= */

    const PERFORMANCE = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentPerformance =
        PERFORMANCE.BALANCED;


    function applyPerformance(mode) {

        currentPerformance =
            mode;


        if (
            mode ===
            PERFORMANCE.LOW
        ) {

            renderer.setPixelRatio(1);

        }


        else if (
            mode ===
            PERFORMANCE.ULTRA
        ) {

            renderer.setPixelRatio(
                window.devicePixelRatio ||
                1
            );

        }


        else {

            renderer.setPixelRatio(
                Math.min(
                    window.devicePixelRatio ||
                    1,
                    2
                )
            );

        }

    }


    applyPerformance(
        PERFORMANCE.BALANCED
    );


    /* =========================================================
       GRAPHICS
    ========================================================= */

    const GRAPHICS = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentGraphics =
        GRAPHICS.BALANCED;


    function applyGraphics(mode) {

        currentGraphics =
            mode;


        if (!stars) return;


        if (
            mode ===
            GRAPHICS.LOW
        ) {

            renderer.shadowMap.enabled =
                false;

            stars.material.size =
                0.8;

        }


        else if (
            mode ===
            GRAPHICS.ULTRA
        ) {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.6;

        }


        else {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.2;

        }

    }


    applyGraphics(
        GRAPHICS.BALANCED
    );


    /* =========================================================
       VR MODE
    ========================================================= */

    let vrMode = false;


    function toggleVRMode() {

        vrMode =
            !vrMode;


        document.body.classList.toggle(
            "vr-mode",
            vrMode
        );


        console.log(
            vrMode
                ? "🥽 VR MODE ENABLED"
                : "❌ VR MODE DISABLED"
        );

    }


    window.toggleVRMode =
        toggleVRMode;


    /* =========================================================
       RESIZE
    ========================================================= */

    function resizeRenderer() {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();


        renderer.setSize(
            window.innerWidth,
            window.innerHeight,
            false
        );


        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio ||
                1,
                2
            )
        );

    }


    window.addEventListener(
        "resize",
        resizeRenderer
    );


    /* =========================================================
       ANIMATION
    ========================================================= */

    function animate() {

        requestAnimationFrame(
            animate
        );


        if (earth) {

            earth.rotation.y +=
                SETTINGS.earthRotationSpeed;

        }


        if (atmosphere) {

            atmosphere.rotation.y +=
                SETTINGS.earthRotationSpeed *
                0.65;


            atmosphere.material.opacity =
                0.20 +
                Math.sin(
                    clock.getElapsedTime() *
                    2
                ) *
                0.02;

        }


        if (moon) {

            moon.rotation.y +=
                SETTINGS.moonRotationSpeed;

        }


        if (moonOrbit) {

            moonOrbit.rotation.y +=
                SETTINGS.moonOrbitSpeed;

        }


        if (sun) {

            sun.rotation.y +=
                0.001;

        }


        if (stars) {

            stars.rotation.y +=
                0.00008;

            stars.rotation.x +=
                0.00002;

        }


        updateCamera();


        renderer.render(
            scene,
            camera
        );

    }


    loadingManager.onLoad =
        function () {

            const loading =
                document.getElementById(
                    "loading"
                );

            if (loading) {

                loading.style.display =
                    "none";

            }

        };


    resizeRenderer();

    animate();


    console.log(
        "🌍 THE OUR EARTH — Complete script loaded successfully."
    );

}/* THE OUR EARTH — Complete Button & Interaction Script */

const canvas = document.getElementById("bg");

if (typeof THREE === "undefined") {
    console.error("Three.js is not loaded. Make sure three.min.js is loaded before script.js.");
} else {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        5000
    );

    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const clock = new THREE.Clock();

    const loadingManager = new THREE.LoadingManager();

    const loader = new THREE.TextureLoader(loadingManager);

    const TEXTURES = {
        earthDay:
            "assets/textures/earth_day_eastern_hemisphere.jpg",

        earthNight:
            "assets/textures/earth_night_eastern_hemisphere.jpg",

        moon:
            "assets/textures/moon.jpg",

        sun:
            "assets/textures/sun.jpg"
    };

    const SETTINGS = {
        earthRadius: 2,

        moonRadius: 0.55,

        moonDistance: 5,

        earthRotationSpeed: 0.0015,

        moonRotationSpeed: 0.001,

        moonOrbitSpeed: 0.0025
    };

    let earth;
    let atmosphere;
    let moon;
    let sun;
    let stars;

    const earthSystem =
        new THREE.Group();

    scene.add(earthSystem);


    /* =========================================================
       EARTH
    ========================================================= */

    const earthDayTexture =
        loader.load(TEXTURES.earthDay);

    const earthNightTexture =
        loader.load(TEXTURES.earthNight);

    if (THREE.SRGBColorSpace) {

        earthDayTexture.colorSpace =
            THREE.SRGBColorSpace;

        earthNightTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const earthGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius,
            128,
            128
        );

    const earthMaterial =
        new THREE.MeshStandardMaterial({

            map: earthDayTexture,

            emissiveMap:
                earthNightTexture,

            emissive: 0xffffff,

            emissiveIntensity: 0.18,

            roughness: 1,

            metalness: 0

        });

    earth =
        new THREE.Mesh(
            earthGeometry,
            earthMaterial
        );

    earth.castShadow = true;

    earth.receiveShadow = true;

    earth.rotation.z =
        THREE.MathUtils.degToRad(23.5);

    earthSystem.add(earth);


    /* =========================================================
       ATMOSPHERE
    ========================================================= */

    const atmosphereGeometry =
        new THREE.SphereGeometry(
            SETTINGS.earthRadius + 0.08,
            128,
            128
        );

    const atmosphereMaterial =
        new THREE.MeshPhongMaterial({

            color: 0x66ccff,

            transparent: true,

            opacity: 0.22,

            blending:
                THREE.AdditiveBlending,

            side:
                THREE.DoubleSide,

            depthWrite: false

        });

    atmosphere =
        new THREE.Mesh(
            atmosphereGeometry,
            atmosphereMaterial
        );

    earthSystem.add(atmosphere);


    /* =========================================================
       SUN
    ========================================================= */

    const sunTexture =
        loader.load(TEXTURES.sun);

    if (THREE.SRGBColorSpace) {

        sunTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const sunGeometry =
        new THREE.SphereGeometry(
            0.55,
            64,
            64
        );

    const sunMaterial =
        new THREE.MeshBasicMaterial({

            map: sunTexture,

            color: 0xffffff

        });

    sun =
        new THREE.Mesh(
            sunGeometry,
            sunMaterial
        );

    sun.position.set(
        -12,
        2,
        -6
    );

    scene.add(sun);


    const sunGlow =
        new THREE.PointLight(
            0xffffff,
            3,
            100
        );

    sun.add(sunGlow);


    const sunLight =
        new THREE.DirectionalLight(
            0xffffff,
            3
        );

    sunLight.position.copy(
        sun.position
    );

    scene.add(sunLight);


    const ambientLight =
        new THREE.AmbientLight(
            0x404040,
            0.5
        );

    scene.add(ambientLight);


    /* =========================================================
       MOON
    ========================================================= */

    const moonTexture =
        loader.load(TEXTURES.moon);

    if (THREE.SRGBColorSpace) {

        moonTexture.colorSpace =
            THREE.SRGBColorSpace;

    }

    const moonGeometry =
        new THREE.SphereGeometry(
            SETTINGS.moonRadius,
            64,
            64
        );

    const moonMaterial =
        new THREE.MeshStandardMaterial({

            map: moonTexture,

            roughness: 1,

            metalness: 0

        });


    const moonOrbit =
        new THREE.Group();

    earthSystem.add(moonOrbit);


    moon =
        new THREE.Mesh(
            moonGeometry,
            moonMaterial
        );

    moon.position.set(
        SETTINGS.moonDistance,
        0,
        0
    );

    moon.castShadow = true;

    moon.receiveShadow = true;

    moonOrbit.add(moon);


    /* =========================================================
       STARS
    ========================================================= */

    const starGeometry =
        new THREE.BufferGeometry();

    const starVertices = [];

    const starCount = 3000;

    for (
        let i = 0;
        i < starCount;
        i++
    ) {

        const x =
            (Math.random() - 0.5) * 2000;

        const y =
            (Math.random() - 0.5) * 2000;

        const z =
            (Math.random() - 0.5) * 2000;

        starVertices.push(
            x,
            y,
            z
        );

    }

    starGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(
            starVertices,
            3
        )

    );


    const starMaterial =
        new THREE.PointsMaterial({

            color: 0xffffff,

            size: 1.2,

            sizeAttenuation: true

        });


    stars =
        new THREE.Points(
            starGeometry,
            starMaterial
        );

    scene.add(stars);


    /* =========================================================
       CAMERA CONTROLS
    ========================================================= */

    const CAMERA = {

        zoom: 1,

        targetZoom: 1,

        minZoom: 0.8,

        maxZoom: 2.2,

        speed: 0.05

    };


    function zoomIn() {

        CAMERA.targetZoom =
            Math.min(
                CAMERA.targetZoom + 0.2,
                CAMERA.maxZoom
            );

    }


    function zoomOut() {

        CAMERA.targetZoom =
            Math.max(
                CAMERA.targetZoom - 0.2,
                CAMERA.minZoom
            );

    }


    function updateCamera() {

        CAMERA.zoom +=
            (
                CAMERA.targetZoom -
                CAMERA.zoom
            ) * CAMERA.speed;

        camera.position.z =
            8 / CAMERA.zoom;

    }


    /* =========================================================
       EXPLORE EARTH
    ========================================================= */

    let exploring = false;


    function startExploration() {

        if (exploring) return;

        exploring = true;

        CAMERA.targetZoom = 1.45;

        const hero =
            document.querySelector(".hero");

        if (hero) {

            hero.style.transition =
                "opacity 1s ease";

            hero.style.opacity =
                "0";

            setTimeout(
                function () {

                    hero.style.display =
                        "none";

                },
                1000
            );

        }

        const timeline =
            document.getElementById(
                "timeline"
            );

        if (timeline) {

            timeline.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       AUDIO
    ========================================================= */

    window.backgroundMusic =
        new Audio(
            "assets/audio/background.mp3"
        );

    window.ambientSound =
        new Audio(
            "assets/audio/ambient.mp3"
        );

    window.clickSound =
        new Audio(
            "assets/audio/click.mp3"
        );


    backgroundMusic.loop = true;

    backgroundMusic.volume = 0.5;

    backgroundMusic.preload = "auto";


    ambientSound.loop = true;

    ambientSound.volume = 0.25;

    ambientSound.preload = "auto";


    clickSound.volume = 0.6;

    clickSound.preload = "auto";


    function playBackgroundMusic() {

        backgroundMusic
            .play()
            .catch(
                function () {}
            );

    }


    function pauseBackgroundMusic() {

        backgroundMusic.pause();

    }


    function stopBackgroundMusic() {

        backgroundMusic.pause();

        backgroundMusic.currentTime =
            0;

    }


    function playAmbientSound() {

        ambientSound
            .play()
            .catch(
                function () {}
            );

    }


    function stopAmbientSound() {

        ambientSound.pause();

        ambientSound.currentTime =
            0;

    }


    function playClickSound() {

        clickSound.currentTime =
            0;

        clickSound
            .play()
            .catch(
                function () {}
            );

    }


    function toggleMute() {

        const newState =
            !backgroundMusic.muted;

        backgroundMusic.muted =
            newState;

        ambientSound.muted =
            newState;

        clickSound.muted =
            newState;

    }


    /* =========================================================
       TIMELINE DATA
    ========================================================= */

    const stageData = {

        earth: {

            title:
                "🌍 Birth of Earth",

            text:
                "About 4.54 billion years ago, Earth formed from material surrounding the young Sun. The early Earth was extremely hot and volcanic."

        },


        moon: {

            title:
                "🌙 Formation of the Moon",

            text:
                "A giant collision involving the young Earth is one leading explanation for the formation of our Moon."

        },


        dinosaurs: {

            title:
                "🦖 Age of Dinosaurs",

            text:
                "During the Mesozoic Era, dinosaurs became an important part of Earth's ecosystems. The era included the Triassic, Jurassic, and Cretaceous periods."

        },


        ice: {

            title:
                "🧊 Ice Ages",

            text:
                "Earth experienced periods when large areas of land were covered by ice sheets. Earth's climate changed repeatedly throughout its long history."

        },


        civilization: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        civilizations: {

            title:
                "🏛️ Ancient Civilizations",

            text:
                "Human societies developed agriculture, cities, writing, science, trade, and complex civilizations."

        },


        modern: {

            title:
                "🌎 Modern Earth",

            text:
                "Today Earth is home to billions of people and an enormous variety of life."

        }

    };


    function openStage(stage) {

        const data =
            stageData[stage];

        if (!data) {

            console.warn(
                "Unknown stage:",
                stage
            );

            return;

        }


        const stagePanel =
            document.getElementById(
                "stagePanel"
            );

        const stageTitle =
            document.getElementById(
                "stageTitle"
            );

        const stageText =
            document.getElementById(
                "stageText"
            );


        if (stageTitle) {

            stageTitle.textContent =
                data.title;

        }


        if (stageText) {

            stageText.textContent =
                data.text;

        }


        if (stagePanel) {

            stagePanel.classList.add(
                "active"
            );

        }

    }


    function closeStage() {

        const panel =
            document.getElementById(
                "stagePanel"
            );

        if (panel) {

            panel.classList.remove(
                "active"
            );

        }

    }


    /* =========================================================
       SURPRISE
    ========================================================= */

    const surpriseFacts = [

        "🌍 Earth is about 4.54 billion years old.",

        "🌙 The Moon is Earth's natural satellite.",

        "💧 Most of Earth's surface is covered by water.",

        "🦖 Dinosaurs lived on Earth for millions of years.",

        "🌋 Earth is still geologically active today.",

        "⭐ Earth is one of eight planets in our Solar System."

    ];


    function showSurprise() {

        const output =
            document.getElementById(
                "surpriseText"
            );

        if (!output) return;


        const fact =
            surpriseFacts[
                Math.floor(
                    Math.random() *
                    surpriseFacts.length
                )
            ];


        output.textContent =
            fact;


        const surprise =
            document.getElementById(
                "surprise"
            );

        if (surprise) {

            surprise.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    /* =========================================================
       BUTTONS
    ========================================================= */

    const exploreBtn =
        document.getElementById(
            "exploreBtn"
        );

    if (exploreBtn) {

        exploreBtn.addEventListener(
            "click",
            startExploration
        );

    }


    const zoomInBtn =
        document.getElementById(
            "zoomInBtn"
        );

    if (zoomInBtn) {

        zoomInBtn.addEventListener(
            "click",
            zoomIn
        );

    }


    const zoomOutBtn =
        document.getElementById(
            "zoomOutBtn"
        );

    if (zoomOutBtn) {

        zoomOutBtn.addEventListener(
            "click",
            zoomOut
        );

    }


    const timelineBtn =
        document.getElementById(
            "timelineBtn"
        );

    if (timelineBtn) {

        timelineBtn.addEventListener(
            "click",
            function () {

                const timeline =
                    document.getElementById(
                        "timeline"
                    );

                if (timeline) {

                    timeline.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }


    const surpriseBtn =
        document.getElementById(
            "surpriseBtn"
        );

    if (surpriseBtn) {

        surpriseBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const surpriseFactBtn =
        document.getElementById(
            "surpriseFactBtn"
        );

    if (surpriseFactBtn) {

        surpriseFactBtn.addEventListener(
            "click",
            showSurprise
        );

    }


    const audioPlayBtn =
        document.getElementById(
            "audioPlayBtn"
        );

    if (audioPlayBtn) {

        audioPlayBtn.addEventListener(
            "click",
            function () {

                playBackgroundMusic();

                playAmbientSound();

            }
        );

    }


    const audioPauseBtn =
        document.getElementById(
            "audioPauseBtn"
        );

    if (audioPauseBtn) {

        audioPauseBtn.addEventListener(
            "click",
            function () {

                pauseBackgroundMusic();

                stopAmbientSound();

            }
        );

    }


    const audioMuteBtn =
        document.getElementById(
            "audioMuteBtn"
        );

    if (audioMuteBtn) {

        audioMuteBtn.addEventListener(
            "click",
            toggleMute
        );

    }


    const closeHistoryBtn =
        document.getElementById(
            "closeHistoryBtn"
        );

    if (closeHistoryBtn) {

        closeHistoryBtn.addEventListener(
            "click",
            function () {

                const historyDisplay =
                    document.getElementById(
                        "historyDisplay"
                    );

                if (historyDisplay) {

                    historyDisplay.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    /* =========================================================
       EXPLORE STAGE BUTTONS
    ========================================================= */

    document
        .querySelectorAll(
            ".stage-btn, .explore-stage-btn"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();

                        const stage =
                            button.dataset.stage;

                        openStage(stage);

                    }
                );

            }
        );


    /* =========================================================
       CLOSE STAGE
    ========================================================= */

    const closeStageBtn =
        document.getElementById(
            "closeStage"
        );

    if (closeStageBtn) {

        closeStageBtn.addEventListener(
            "click",
            closeStage
        );

    }


    const stagePanel =
        document.getElementById(
            "stagePanel"
        );

    if (stagePanel) {

        stagePanel.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    stagePanel
                ) {

                    closeStage();

                }

            }
        );

    }


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key ===
                "Escape"
            ) {

                closeStage();

            }

        }
    );


    /* =========================================================
       GLOBAL BUTTON SOUND
    ========================================================= */

    document.addEventListener(
        "click",
        function (event) {

            const button =
                event.target.closest(
                    "button"
                );

            if (!button) return;

            playClickSound();

        }
    );


    /* =========================================================
       FIRST USER INTERACTION AUDIO
    ========================================================= */

    let audioStarted =
        false;


    function startAudioAfterInteraction() {

        if (audioStarted) return;

        audioStarted = true;

        playBackgroundMusic();

        playAmbientSound();

        document.removeEventListener(
            "click",
            startAudioAfterInteraction
        );

    }


    document.addEventListener(
        "click",
        startAudioAfterInteraction
    );


    /* =========================================================
       PERFORMANCE
    ========================================================= */

    const PERFORMANCE = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentPerformance =
        PERFORMANCE.BALANCED;


    function applyPerformance(mode) {

        currentPerformance =
            mode;


        if (
            mode ===
            PERFORMANCE.LOW
        ) {

            renderer.setPixelRatio(1);

        }


        else if (
            mode ===
            PERFORMANCE.ULTRA
        ) {

            renderer.setPixelRatio(
                window.devicePixelRatio ||
                1
            );

        }


        else {

            renderer.setPixelRatio(
                Math.min(
                    window.devicePixelRatio ||
                    1,
                    2
                )
            );

        }

    }


    applyPerformance(
        PERFORMANCE.BALANCED
    );


    /* =========================================================
       GRAPHICS
    ========================================================= */

    const GRAPHICS = {

        LOW: "low",

        BALANCED: "balanced",

        ULTRA: "ultra"

    };


    let currentGraphics =
        GRAPHICS.BALANCED;


    function applyGraphics(mode) {

        currentGraphics =
            mode;


        if (!stars) return;


        if (
            mode ===
            GRAPHICS.LOW
        ) {

            renderer.shadowMap.enabled =
                false;

            stars.material.size =
                0.8;

        }


        else if (
            mode ===
            GRAPHICS.ULTRA
        ) {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.6;

        }


        else {

            renderer.shadowMap.enabled =
                true;

            stars.material.size =
                1.2;

        }

    }


    applyGraphics(
        GRAPHICS.BALANCED
    );


    /* =========================================================
       VR MODE
    ========================================================= */

    let vrMode = false;


    function toggleVRMode() {

        vrMode =
            !vrMode;


        document.body.classList.toggle(
            "vr-mode",
            vrMode
        );


        console.log(
            vrMode
                ? "🥽 VR MODE ENABLED"
                : "❌ VR MODE DISABLED"
        );

    }


    window.toggleVRMode =
        toggleVRMode;


    /* =========================================================
       RESIZE
    ========================================================= */

    function resizeRenderer() {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();


        renderer.setSize(
            window.innerWidth,
            window.innerHeight,
            false
        );


        renderer.setPixelRatio(
            Math.min(
                window.devicePixelRatio ||
                1,
                2
            )
        );

    }


    window.addEventListener(
        "resize",
        resizeRenderer
    );


    /* =========================================================
       ANIMATION
    ========================================================= */

    function animate() {

        requestAnimationFrame(
            animate
        );


        if (earth) {

            earth.rotation.y +=
                SETTINGS.earthRotationSpeed;

        }


        if (atmosphere) {

            atmosphere.rotation.y +=
                SETTINGS.earthRotationSpeed *
                0.65;


            atmosphere.material.opacity =
                0.20 +
                Math.sin(
                    clock.getElapsedTime() *
                    2
                ) *
                0.02;

        }


        if (moon) {

            moon.rotation.y +=
                SETTINGS.moonRotationSpeed;

        }


        if (moonOrbit) {

            moonOrbit.rotation.y +=
                SETTINGS.moonOrbitSpeed;

        }


        if (sun) {

            sun.rotation.y +=
                0.001;

        }


        if (stars) {

            stars.rotation.y +=
                0.00008;

            stars.rotation.x +=
                0.00002;

        }


        updateCamera();


        renderer.render(
            scene,
            camera
        );

    }


    loadingManager.onLoad =
        function () {

            const loading =
                document.getElementById(
                    "loading"
                );

            if (loading) {

                loading.style.display =
                    "none";

            }

        };


    resizeRenderer();

    animate();


    console.log(
        "🌍 THE OUR EARTH — Complete script loaded successfully."
    );

}