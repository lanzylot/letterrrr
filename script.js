const button = document.getElementById("beginButton");
const letter = document.getElementById("letter");

// Begin reading button
button.addEventListener("click", function () {
    letter.scrollIntoView({
        behavior: "smooth"
    });
});

// Scroll-driven flowering vine animation
const plant = document.querySelector(".plant");
const plantStem = document.querySelector(".plant-stem");
const plantFlowers = document.querySelectorAll(".plant-flower");

if (plant && plantStem && plantFlowers.length > 0) {

    const stemLength = plantStem.getTotalLength();

    plantStem.style.strokeDasharray = stemLength;
    plantStem.style.strokeDashoffset = stemLength;

    function updatePlant() {

        const letterTop =
            letter.getBoundingClientRect().top + window.scrollY;

        const letterHeight = letter.offsetHeight;

        const scrollPosition =
            window.scrollY + window.innerHeight * 0.35;

        let progress =
            (scrollPosition - letterTop) / letterHeight;

        progress = Math.max(0, Math.min(1, progress));

        plantStem.style.strokeDashoffset =
            stemLength * (1 - progress);

        plantFlowers.forEach(function (flower) {

            const flowerProgress =
                Number(flower.dataset.flowerProgress);

            const flowerGrowth = Math.max(
                0,
                Math.min(1, (progress - flowerProgress) / 0.04)
            );

            flower.style.opacity = flowerGrowth;

        });
    }

    let animationFrame;

    function requestPlantUpdate() {

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

        animationFrame = requestAnimationFrame(updatePlant);
    }

    window.addEventListener("scroll", requestPlantUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestPlantUpdate);

    updatePlant();
}

/* =================================
   INTERACTIVE FISH AND DIALOGUE
================================= */

const oceanScene = document.querySelector(".ocean-scene");
const oceanFish = document.querySelectorAll(".ocean-fish");

const fishDialogue = document.getElementById("fishDialogue");
const dialogueTitle = document.getElementById("dialogueTitle");
const dialogueMessage = document.getElementById("dialogueMessage");
const closeDialogue = document.getElementById("closeDialogue");

let selectedFish = null;

// Create pixel bubbles around the selected fish
function createFishBurst(fish) {

    const fishRect = fish.getBoundingClientRect();
    const sceneRect = oceanScene.getBoundingClientRect();

    const burst = document.createElement("div");
    burst.className = "fish-burst";

    burst.style.left =
        `${fishRect.left + fishRect.width / 2 - sceneRect.left}px`;

    burst.style.top =
        `${fishRect.top + fishRect.height / 2 - sceneRect.top}px`;

    const directions = [
        [-25, -25],
        [0, -35],
        [25, -25],
        [35, 0],
        [25, 25],
        [0, 35],
        [-25, 25],
        [-35, 0]
    ];

    directions.forEach(function (direction, index) {

        const pixel = document.createElement("span");

        pixel.className = "burst-pixel";

        pixel.style.setProperty("--burst-x", `${direction[0]}px`);
        pixel.style.setProperty("--burst-y", `${direction[1]}px`);

        pixel.style.animationDelay = `${index * 0.025}s`;

        burst.appendChild(pixel);

    });

    oceanScene.appendChild(burst);

    setTimeout(function () {
        burst.remove();
    }, 800);
}

// Open dialogue for a selected fish
function activateFish(fish) {

    if (selectedFish) {
        selectedFish.classList.remove("is-selected");
        selectedFish.setAttribute("aria-expanded", "false");
    }

    selectedFish = fish;

    fish.classList.add("is-selected");
    fish.setAttribute("aria-expanded", "true");

    dialogueTitle.textContent = fish.dataset.title;
    dialogueMessage.textContent = fish.dataset.message;

    createFishBurst(fish);

    fishDialogue.hidden = false;
}

// Click and keyboard interactions
oceanFish.forEach(function (fish) {

    fish.addEventListener("click", function () {
        activateFish(fish);
    });

    fish.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activateFish(fish);
        }

    });

});

// Close dialogue and resume swimming
function dismissFishDialogue() {

    if (selectedFish) {
        selectedFish.classList.remove("is-selected");
        selectedFish.setAttribute("aria-expanded", "false");

        selectedFish.focus();
    }

    selectedFish = null;
    fishDialogue.hidden = true;
}

closeDialogue.addEventListener("click", dismissFishDialogue);

// Escape key closes fish dialogue
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !fishDialogue.hidden) {
        dismissFishDialogue();
    }

});

/* =================================
   OCEAN NOTE AND INTRO POPUPS
================================= */

const dateNotePopup = document.getElementById("dateNotePopup");
const continueToOcean = document.getElementById("continueToOcean");

const oceanIntro = document.getElementById("oceanIntro");
const exploreOcean = document.getElementById("exploreOcean");
const oceanSection = document.getElementById("ocean");

let oceanPopupsHaveAppeared = false;

// Show the personal note when she reaches the ocean
const oceanObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting && !oceanPopupsHaveAppeared) {

            oceanPopupsHaveAppeared = true;

            setTimeout(function () {
                dateNotePopup.hidden = false;
                continueToOcean.focus();
            }, 500);

            oceanObserver.disconnect();
        }

    });

}, {
    threshold: 0.35
});

oceanObserver.observe(oceanSection);

// Continue from the personal note to the ocean introduction
continueToOcean.addEventListener("click", function () {

    dateNotePopup.hidden = true;

    oceanIntro.hidden = false;

    exploreOcean.focus();

});

// Close the introduction and explore the fish
exploreOcean.addEventListener("click", function () {

    oceanIntro.hidden = true;

    const firstFish = document.querySelector(".ocean-fish");

    if (firstFish) {
        firstFish.focus();
    }

});

/* =================================
   TREASURE CHEST AND MESSAGE
================================= */

const treasureChest = document.getElementById("treasureChest");
const treasureMessage = document.getElementById("treasureMessage");
const closeTreasure = document.getElementById("closeTreasure");

// Open the chest and reveal the message
if (treasureChest && treasureMessage) {

    treasureChest.addEventListener("click", function () {

        treasureChest.classList.add("is-open");
        treasureChest.setAttribute("aria-expanded", "true");

        treasureMessage.hidden = false;

        if (closeTreasure) {
            closeTreasure.focus();
        }

    });

    // Close the message and return the chest to its closed state
    if (closeTreasure) {
        closeTreasure.addEventListener("click", function () {

            treasureMessage.hidden = true;

            treasureChest.classList.remove("is-open");
            treasureChest.setAttribute("aria-expanded", "false");

            treasureChest.focus();

        });
    }

    // Escape key closes the treasure message
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !treasureMessage.hidden) {

            treasureMessage.hidden = true;

            treasureChest.classList.remove("is-open");
            treasureChest.setAttribute("aria-expanded", "false");

            treasureChest.focus();
        }

    });
}


