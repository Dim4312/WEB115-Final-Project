const clue = "Archive code clue: remove the decimal point from 91.7.";
const saveKey = "last-broadcast-save";

let state = { sceneId: "start", clues: [] };
let savedGame = "";

const sceneTitle = document.getElementById("scene-title");
const locationText = document.getElementById("location");
const storyImage = document.getElementById("story-image");
const imageHint = document.getElementById("image-hint");
const paragraphs = [
    document.getElementById("paragraph1"),
    document.getElementById("paragraph2"),
    document.getElementById("paragraph3")
];
const choiceButtons = [
    document.getElementById("choice-one"),
    document.getElementById("choice-two")
];
const shortcutHint = document.getElementById("shortcut-hint");
const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("archive-code");
const codeMessage = document.getElementById("code-message");
const clueList = document.getElementById("clues");
const noClues = document.getElementById("no-clues");
const progressForm = document.getElementById("progress-form");
const progressAction = document.getElementById("progress-action");
const saveMessage = document.getElementById("save-message");
const lastEnding = document.getElementById("last-ending");

function changeImage(filename, altText) {
    storyImage.src = "images/" + filename;
    storyImage.alt = altText;
}

function showClues() {
    // Rebuild the list so it also reflects loaded games and restarts.
    clueList.textContent = "";
    noClues.hidden = state.clues.length > 0;

    for (let i = 0; i < state.clues.length; i++) {
        const entry = document.createElement("li");
        entry.textContent = state.clues[i];
        clueList.appendChild(entry);
    }
}

function showScene(focusTitle) {
    const scene = scenes[state.sceneId];
    const image = sceneImages[scene.image];

    sceneTitle.textContent = scene.title;
    locationText.textContent = scene.location;
    changeImage(scene.image + ".png", image[0]);
    imageHint.textContent = image[1];
    imageHint.hidden = true;
    showClues();

    for (let i = 0; i < paragraphs.length; i++) {
        paragraphs[i].textContent = scene.paragraphs[i] || "";
        paragraphs[i].hidden = !scene.paragraphs[i];
    }

    for (let i = 0; i < choiceButtons.length; i++) {
        const choice = scene.choices[i];
        choiceButtons[i].textContent = choice ? choice.label : "";
        choiceButtons[i].hidden = !choice;
    }

    shortcutHint.textContent = scene.choices.length === 1 ? "Press 1 to choose." : "Press 1 or 2 to choose.";
    shortcutHint.hidden = scene.choices.length === 0;

    // Reuse the first choice button to unlock the archive on the keypad scene.
    const isKeypad = state.sceneId === "keypad";
    codeForm.hidden = !isKeypad;
    choiceButtons[0].type = isKeypad ? "submit" : "button";
    if (isKeypad) {
        choiceButtons[0].textContent = "Unlock";
        choiceButtons[0].hidden = false;
    }

    codeInput.value = "";
    codeInput.removeAttribute("aria-invalid");
    codeMessage.textContent = "";

    if (focusTitle) {
        sceneTitle.focus();
    }
}

function moveTo(sceneId) {
    if (sceneId === "start") {
        state.clues = [];
    }

    if (sceneId === "clue" && state.clues.length === 0) {
        state.clues.push(clue);
    }

    state.sceneId = sceneId;
    saveMessage.textContent = "";
    showScene(true);

    // Keep the last ending in a session cookie when the game is hosted.
    if (location.protocol !== "file:") {
        if (sceneId === "silent" || sceneId === "unverified" || sceneId === "verified") {
            document.cookie = "last-broadcast-ending=" + sceneId + "; SameSite=Lax";
            showLastEnding();
        }
    }
}

function choose(index) {
    const choice = scenes[state.sceneId].choices[index];

    if (choice) {
        moveTo(choice.nextScene);
    }
}

function showLastEnding() {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split("=");
        if (parts[0] === "last-broadcast-ending" && scenes[parts[1]] instanceof Scene) {
            lastEnding.textContent = "Last ending: " + scenes[parts[1]].title;
            lastEnding.hidden = false;
            return;
        }
    }
}

function saveGame() {
    // Keep a copy for this page in case browser storage is unavailable.
    savedGame = JSON.stringify(state);

    try {
        localStorage.setItem(saveKey, savedGame);
        saveMessage.textContent = "Progress saved in this browser.";
    } catch {
        saveMessage.textContent = "Progress saved until this page closes.";
    }
}

function loadGame() {
    let storedGame = savedGame;

    try {
        if (!storedGame) {
            storedGame = localStorage.getItem(saveKey);
        }
    } catch {
        // The current page can still use its in-memory save.
    }

    if (!storedGame) {
        saveMessage.textContent = "No saved game yet.";
        return;
    }

    try {
        const loaded = JSON.parse(storedGame);

        // Check the saved scene and clues before replacing the current progress.
        if (!loaded || !(scenes[loaded.sceneId] instanceof Scene) || !Array.isArray(loaded.clues)) {
            throw new Error("Invalid saved game");
        }

        state.sceneId = loaded.sceneId;
        state.clues = loaded.clues.includes(clue) ? [clue] : [];
        showScene(true);
        saveMessage.textContent = "Saved progress loaded.";
    } catch {
        saveMessage.textContent = "This saved game could not be loaded.";
    }
}

choiceButtons[0].addEventListener("click", function () {
    if (choiceButtons[0].type === "button") {
        choose(0);
    }
});
choiceButtons[1].addEventListener("click", function () {
    choose(1);
});

codeForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const answer = codeInput.value.trim();

    // A malformed entry stays here. A valid but wrong code opens the retry scene.
    if (!/^\d{3}$/.test(answer)) {
        codeMessage.textContent = "Enter exactly three digits.";
        codeInput.setAttribute("aria-invalid", "true");
        codeInput.focus();
        return;
    }

    if (answer === "917") {
        moveTo("verified");
    } else {
        moveTo("retry");
    }
});

codeInput.addEventListener("input", function () {
    codeInput.removeAttribute("aria-invalid");
    codeMessage.textContent = "";
});

document.addEventListener("keydown", function (event) {
    if (event.target === codeInput || event.target === progressAction ||
        event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
        return;
    }

    if (event.key === "1" || event.key === "2") {
        choose(Number(event.key) - 1);
    }
});

function showImageHint() {
    imageHint.hidden = false;
}

function hideImageHint() {
    imageHint.hidden = true;
}

storyImage.addEventListener("mouseover", showImageHint);
storyImage.addEventListener("mouseout", hideImageHint);
storyImage.addEventListener("focus", showImageHint);
storyImage.addEventListener("blur", hideImageHint);

progressForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (progressAction.value === "save") {
        saveGame();
    } else {
        loadGame();
    }
});

showScene(false);
if (location.protocol !== "file:") {
    showLastEnding();
}
