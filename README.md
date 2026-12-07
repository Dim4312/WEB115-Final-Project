# The Last Broadcast

[Play on GitHub Pages](https://dim4312.github.io/WEB115-Final-Project/) · [GitHub repository](https://github.com/Dim4312/WEB115-Final-Project)

## Team Members and Roles

- **Dmytro Vizir (`Dim4312`)** — Project planning, repository setup, README, flowchart, game implementation, and route testing.
- **Abraham Bracho** — Assigned teammate. No project contribution is recorded in this repository.

## Application Overview

*The Last Broadcast* is a browser-based interactive mystery set at a campus radio station. Minutes before midnight, the player picks up a warning recorded with tomorrow's date. The player can investigate inside the broadcast booth or climb to the rooftop antenna to trace the signal. The goal is to decide whether the warning is worth putting on the air.

- Read each scene, check its image, and click a choice button to continue.
- Look for a three-digit code in the station log or on the receiver panel. Enter it at the keypad to open the recording archive and check the warning. If the code is incorrect, you can retry or leave the keypad and preview the recording.
- There are three endings. You can cut the signal, air the warning without checking it, or verify it before airing it.
- Choose **Restart** after any ending to return to the opening scene and try a different route.

## Story Flowchart

```mermaid
flowchart TD
    Start[Pick up the warning] -->|Go inside| Booth[Broadcast booth]
    Start -->|Go upstairs| Roof[Rooftop]

    Booth -->|Look for a clue| Log[Station log]
    Booth -->|Handle the signal now| Desk[Broadcast desk]
    Roof -->|Inspect the antenna| Antenna[Receiving antenna]
    Antenna -->|Trace the signal| Panel[Receiver panel]
    Antenna -->|Shut off the receiver| Silent[Ending 1 - Cut the signal]

    Log -->|Read the note closely| Review[Archive access clue]
    Panel -->|Read the label closely| Review
    Review -->|Go to the archive keypad| Keypad[Enter the archive code]
    Keypad -->|Invalid input format| Keypad
    Keypad -->|Correct code| Verified[Ending 3 - Verify and air the warning]
    Keypad -->|Incorrect code| Retry[Retry or leave the keypad]
    Retry -->|Retry| Keypad
    Retry -->|Leave| Preview[Preview the recording]

    Desk -->|Listen first| Preview
    Desk -->|Cut the signal| Silent
    Preview -->|Air it| Unverified[Ending 2 - Air the unverified warning]
    Preview -->|Cut the signal| Silent

    Silent -->|Restart| Start
    Unverified -->|Restart| Start
    Verified -->|Restart| Start
```

## How to Play

Open the [live site](https://dim4312.github.io/WEB115-Final-Project/), or download the repository and open `index.html` in a browser. No build step or server is needed.

- Click a choice button, or press **1** or **2** on the keyboard.
- Hover over (or tab to) the scene image for a hint.
- Clues you find are listed under **Clues**.
- Under **Progress**, choose **Save progress** or **Load progress**, then select **Apply**. The browser keeps your save using `localStorage`.
- On the live site, a session cookie remembers the last ending you reached.

## JavaScript Features

- A `Scene` class and a `scenes` object hold every scene's text, image, and choices, so adding a scene does not require new HTML.
- `showScene()` uses loops to update the paragraphs and choice buttons. `showClues()` uses `document.createElement()` to add each clue to the page.
- The archive keypad uses a form `submit` event and a regular expression to accept exactly three digits, then branches to the verified ending or the retry scene.
- Save and load use `JSON.stringify` / `JSON.parse` with `try...catch`, and a loaded save is checked before it is used.
- Keyboard shortcuts, mouse and focus events for image hints, and focus management for screen reader users.

## Sources and Credits

- The story flowchart uses [Mermaid flowchart syntax](https://mermaid.js.org/syntax/flowchart.html).
- The six scene illustrations were made for this project's playtest and are included in [the images folder](images/).

## Files

- `index.html` — page structure and controls
- `style.css` — layout and colors
- `story.js` — the `Scene` class, all scenes, choices, and image descriptions
- `game.js` — choices, clues, keypad validation, saving, and loading
- `images/` — scene illustrations
