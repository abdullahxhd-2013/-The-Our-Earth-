document.addEventListener("DOMContentLoaded", function () {

    /* ================= ELEMENTS ================= */

    const exploreBtn = document.getElementById("exploreBtn");
    const aboutBtn = document.getElementById("aboutBtn");
    const timelineBtn = document.getElementById("timelineBtn");
    const surpriseNavBtn = document.getElementById("surpriseNavBtn");

    const surpriseFactBtn = document.getElementById("surpriseFactBtn");
    const surpriseText = document.getElementById("surpriseText");

    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");

    const historyDisplay = document.getElementById("historyDisplay");
    const closeHistoryBtn = document.getElementById("closeHistoryBtn");

    const historyIcon = document.getElementById("historyIcon");
    const historyTitle = document.getElementById("historyTitle");
    const historyText = document.getElementById("historyText");

    const stagePanel = document.getElementById("stagePanel");
    const closeStage = document.getElementById("closeStage");

    const stageTitle = document.getElementById("stageTitle");
    const stageText = document.getElementById("stageText");

    const audioPlayBtn = document.getElementById("audioPlayBtn");
    const audioPauseBtn = document.getElementById("audioPauseBtn");
    const audioMuteBtn = document.getElementById("audioMuteBtn");

    const backgroundMusic =
        document.getElementById("backgroundMusic");


    /* ================= STAGE DATA ================= */

    const stages = {

        earth: {
            icon: "🌍",
            title: "Formation of Earth",
            text: "Earth formed about 4.5 billion years ago from material surrounding the young Sun."
        },

        moon: {
            icon: "🌙",
            title: "Formation of the Moon",
            text: "The Moon is thought to have formed after a giant impact involving the young Earth."
        },

        life: {
            icon: "🦠",
            title: "First Life",
            text: "The earliest evidence of life dates back billions of years, with simple organisms living in ancient oceans."
        },

        oxygen: {
            icon: "💨",
            title: "Oxygen Revolution",
            text: "Photosynthetic microorganisms released oxygen into Earth's atmosphere and changed the planet's environment."
        },

        snowball: {
            icon: "❄️",
            title: "Snowball Earth",
            text: "Earth experienced periods of extreme global glaciation during its ancient history."
        },

        ediacaran: {
            icon: "🌊",
            title: "Ediacaran Life",
            text: "Unusual soft-bodied organisms lived in Earth's oceans during the Ediacaran Period."
        },

        cambrian: {
            icon: "🦐",
            title: "Cambrian Explosion",
            text: "Many major animal groups appeared and marine ecosystems became much more diverse."
        },

        landlife: {
            icon: "🌿",
            title: "Life Moves Onto Land",
            text: "Plants and animals gradually established themselves on land."
        },

        vertebrates: {
            icon: "🐟",
            title: "Vertebrates",
            text: "Vertebrate animals diversified through Earth's oceans and land."
        },

        permian: {
            icon: "🌋",
            title: "Permian World",
            text: "The Permian Period featured large continental regions and diverse reptiles."
        },

        dinosaurs: {
            icon: "🦖",
            title: "Dinosaurs",
            text: "Dinosaurs became an important part of terrestrial ecosystems for more than 160 million years."
        },

        pangaea: {
            icon: "🌎",
            title: "Pangaea",
            text: "Pangaea was a supercontinent that eventually broke apart because of tectonic movement."
        },

        flowers: {
            icon: "🌸",
            title: "Flowering Plants",
            text: "Flowering plants evolved and later became widespread across many ecosystems."
        },

        extinction: {
            icon: "☄️",
            title: "Mass Extinction",
            text: "A major impact about 66 million years ago was associated with a mass extinction."
        },

        mammals: {
            icon: "🐘",
            title: "Mammal Expansion",
            text: "Mammals diversified into many ecological roles after the end-Cretaceous extinction."
        },

        ice: {
            icon: "🧊",
            title: "Ice Ages",
            text: "Earth experienced repeated glacial and interglacial periods."
        },

        humans: {
            icon: "🧑",
            title: "Humans",
            text: "Humans evolved over a long period and developed tools, language and culture."
        },

        agriculture: {
            icon: "🌾",
            title: "Agriculture",
            text: "Agriculture developed independently in different regions of the world."
        },

        civilization: {
            icon: "🏛️",
            title: "Civilization",
            text: "Cities, writing, organized societies and technologies developed in different parts of the world."
        },

        modern: {
            icon: "🚀",
            title: "Modern Earth",
            text: "Today Earth is home to billions of people and an enormous variety of life."
        }

    };


    /* ================= SURPRISE FACTS ================= */

    const surpriseFacts = [

        "🌍 Earth is approximately 4.5 billion years old.",

        "🌙 The Moon is Earth's natural satellite.",

        "🌊 Most of Earth's surface is covered by oceans.",

        "☀️ Earth receives energy from the Sun every day.",

        "🌋 Volcanoes have helped shape Earth's surface throughout geological history.",

        "🧬 Life has existed on Earth for billions of years.",

        "🦖 Non-avian dinosaurs lived for more than 160 million years.",

        "🛰️ Humans have sent spacecraft to explore the Solar System.",

        "🌌 Earth is located inside the Milky Way galaxy.",

        "💧 Water naturally exists on Earth as a solid, liquid and gas."

    ];


    /* ================= NAVIGATION ================= */

    function goToTimeline() {

        const timeline =
            document.getElementById("timeline");

        if (timeline) {

            timeline.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    function goToSurprise() {

        const surprise =
            document.getElementById("surprise");

        if (surprise) {

            surprise.scrollIntoView({
                behavior: "smooth"
            });

        }

    }


    if (exploreBtn) {

        exploreBtn.addEventListener("click", goToTimeline);

    }


    if (aboutBtn) {

        aboutBtn.addEventListener("click", goToTimeline);

    }


    if (timelineBtn) {

        timelineBtn.addEventListener("click", goToTimeline);

    }


    if (surpriseNavBtn) {

        surpriseNavBtn.addEventListener("click", goToSurprise);

    }


    /* ================= STAGE BUTTONS ================= */

    const stageButtons =
        document.querySelectorAll(".stageBtn");

    stageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card =
                button.closest(".timeline-card");

            if (!card) return;

            const stageKey =
                card.dataset.stage;

            const stage =
                stages[stageKey];

            if (!stage) return;

            historyIcon.textContent =
                stage.icon;

            historyTitle.textContent =
                stage.title;

            historyText.textContent =
                stage.text;

            historyDisplay.classList.add("active");

        });

    });


    /* ================= MORE STAGES ================= */

    const moreStageButtons =
        document.querySelectorAll(".more-stages");

    moreStageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card =
                button.closest(".timeline-card");

            if (!card) return;

            const subStages =
                card.querySelector(".sub-stages");

            if (!subStages) return;

            subStages.classList.toggle("active");

            if (subStages.classList.contains("active")) {

                button.textContent =
                    "Hide Stages ▴";

            } else {

                button.textContent =
                    "More Stages ▾";

            }

        });

    });


    /* ================= SUB-STAGES ================= */

    const subStageButtons =
        document.querySelectorAll(".sub-stage");

    subStageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            stageTitle.textContent =
                button.textContent.trim();

            stageText.textContent =
                "This is an additional part of Earth's long and fascinating history.";

            stagePanel.classList.add("active");

        });

    });


    /* ================= REVEAL SURPRISE ================= */

    if (surpriseFactBtn) {

        surpriseFactBtn.addEventListener("click", function () {

            const randomIndex =
                Math.floor(
                    Math.random() *
                    surpriseFacts.length
                );

            surpriseText.textContent =
                surpriseFacts[randomIndex];

        });

    }


    /* ================= CLOSE HISTORY ================= */

    if (closeHistoryBtn) {

        closeHistoryBtn.addEventListener("click", function () {

            historyDisplay.classList.remove("active");

        });

    }


    /* ================= CLOSE STAGE ================= */

    if (closeStage) {

        closeStage.addEventListener("click", function () {

            stagePanel.classList.remove("active");

        });

    }


    /* ================= OUTSIDE CLICK ================= */

    if (historyDisplay) {

        historyDisplay.addEventListener("click", function (event) {

            if (event.target === historyDisplay) {

                historyDisplay.classList.remove("active");

            }

        });

    }


    /* ================= ESCAPE ================= */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            historyDisplay.classList.remove("active");

            stagePanel.classList.remove("active");

        }

    });


    /* ================= ZOOM ================= */

    let pageZoom = 1;

    if (zoomInBtn) {

        zoomInBtn.addEventListener("click", function () {

            pageZoom += 0.05;

            if (pageZoom > 1.2) {
                pageZoom = 1.2;
            }

            document.body.style.zoom =
                pageZoom;

        });

    }


    if (zoomOutBtn) {

        zoomOutBtn.addEventListener("click", function () {

            pageZoom -= 0.05;

            if (pageZoom < 0.85) {
                pageZoom = 0.85;
            }

            document.body.style.zoom =
                pageZoom;

        });

    }


    /* ================= MUSIC ================= */

    if (backgroundMusic) {

        backgroundMusic.loop = true;
        backgroundMusic.volume = 0.35;

    }


    if (audioPlayBtn && backgroundMusic) {

        audioPlayBtn.addEventListener("click", function () {

            backgroundMusic.play()
                .then(function () {

                    console.log(
                        "Background music started."
                    );

                })
                .catch(function (error) {

                    console.log(
                        "Music could not start:",
                        error
                    );

                });

        });

    }


    if (audioPauseBtn && backgroundMusic) {

        audioPauseBtn.addEventListener("click", function () {

            backgroundMusic.pause();

        });

    }


    if (audioMuteBtn && backgroundMusic) {

        audioMuteBtn.addEventListener("click", function () {

            backgroundMusic.muted =
                !backgroundMusic.muted;

            audioMuteBtn.textContent =
                backgroundMusic.muted
                    ? "🔇"
                    : "🔊";

        });

    }


    /* ================= SUCCESS ================= */

    console.log(
        "🌍 The Our Earth 2.0 loaded successfully."
    );

});