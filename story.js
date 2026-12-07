class Scene {
    constructor(title, location, image, paragraphs, choices) {
        this.title = title;
        this.location = location;
        this.image = image;
        this.paragraphs = paragraphs;
        this.choices = choices;
    }
}

// Each choice names the next scene to show.
const scenes = {
    start: new Scene("Incoming signal", "Campus radio station, 11:52 PM", "booth", [
        "You've got one arm in your coat when the receiver clicks. A voice says, \"If you're in the old science building, stay off the east stairs. The pipe over the landing is about to go.\"",
        "The file is marked 12:03 a.m. tomorrow. Your phone says 11:52 p.m. tonight. You check it twice.",
        "You can check the board in the booth or go up to the antenna and see where the signal's coming from. Behind you, the warning starts again."
    ], [
        { label: "Go inside to the booth", nextScene: "booth" },
        { label: "Climb to the rooftop", nextScene: "roof" }
    ]),
    booth: new Scene("Broadcast booth", "Campus radio station", "booth", [
        "Somebody left half a bag of pretzels beside the board. You move it out of the way. The warning is already queued on the desk where the next song would usually be.",
        "The station log is open under the shelf. If the engineer knew anything about this, that's where she'd have written it down."
    ], [
        { label: "Look for a clue in the log", nextScene: "log" },
        { label: "Handle the signal now", nextScene: "desk" }
    ]),
    roof: new Scene("Rooftop", "Above the station", "roof", [
        "You catch the roof door before the wind slams it. Across the quad, two windows are still lit in the old science building.",
        "A cable from the antenna disappears into a metal box by the railing. Its little green light is blinking."
    ], [{ label: "Inspect the antenna", nextScene: "antenna" }]),
    log: new Scene("Station log", "Campus radio station", "log", [
        "Most of the log is song requests and crossed-out DJ shifts. A note in the margin catches your eye.",
        "It says, \"Archive code is the station frequency. Leave out the dot.\" The rest of the page is a complaint about somebody losing the key again."
    ], [{ label: "Read the note closely", nextScene: "clue" }]),
    desk: new Scene("Broadcast desk", "Campus radio station", "booth", [
        "There's a handwritten label on the mixer that says AIR. You've hit that switch plenty of times to play a song. This feels different.",
        "You could listen through the headphones first. The power switch is right there, too."
    ], [
        { label: "Listen first", nextScene: "preview" },
        { label: "Cut the signal", nextScene: "silent" }
    ]),
    antenna: new Scene("Receiving antenna", "Above the station", "roof", [
        "A little display at the base of the antenna reads 91.7. That's your station. As far as you know, you're the only one still on shift.",
        "The cable runs past the roof breaker. You can follow it to the receiver box or flip the breaker and stop the signal here."
    ], [
        { label: "Trace the signal", nextScene: "panel" },
        { label: "Shut off the receiver", nextScene: "silent" }
    ]),
    panel: new Scene("Receiver panel", "Above the station", "receiver", [
        "The latch sticks, then opens hard enough to knock your knuckles. On the inside of the cover, someone's stuck a strip of masking tape.",
        "In marker it says, \"Need the archive code? Use our frequency. No decimal.\""
    ], [{ label: "Read the label closely", nextScene: "clue" }]),
    clue: new Scene("Archive access clue", "Station records", "log", [
        "Every DJ at the station says \"ninety-one point seven\" about twenty times a shift. Drop the dot and you have three digits to try.",
        "The archive should have a copy of the clip and a record of who sent it. You'd feel a lot better about going on air if you had a name.",
        "You jot the hint down before heading to the archive."
    ], [{ label: "Go to the archive keypad", nextScene: "keypad" }]),
    keypad: new Scene("Archive keypad", "Station archive", "receiver", [
        "The hallway outside the archive is dark except for the little red light over the keypad. You use your phone to see the numbers.",
        "The keypad takes three digits. What was the station frequency again?"
    ], []),
    retry: new Scene("Code rejected", "Station archive", "receiver", [
        "You get a flat buzz. The handle won't budge.",
        "It's 11:58. You can try the code again or head back to the booth and listen to the clip while there's still time."
    ], [
        { label: "Try again", nextScene: "keypad" },
        { label: "Leave the keypad", nextScene: "preview" }
    ]),
    preview: new Scene("Recording preview", "Broadcast desk", "booth", [
        "Through the headphones, you hear a second person in the background asking if there's anyone upstairs. Then the clip cuts off.",
        "You play the last few seconds again. There's no name. You try the campus facilities number, but nobody picks up.",
        "The clock on the board rolls over to 11:59. Do you air what you've got?"
    ], [
        { label: "Air the warning", nextScene: "unverified" },
        { label: "Cut the signal", nextScene: "silent" }
    ]),
    silent: new Scene("Signal cut", "Ending 1 of 3", "offline", [
        "The warning cuts out halfway through the word \"stairs.\" You wait until midnight passes, then lock up.",
        "In the morning, there's yellow tape across the east entrance. A custodian waves you around to the other side. You almost ask what happened."
    ], [{ label: "Restart", nextScene: "start" }]),
    unverified: new Scene("Unverified broadcast", "Ending 2 of 3", "booth", [
        "You put the clip on air and tell anyone in the building to take another way out. A couple of minutes later, a listener calls and asks if you know who sent it. You have to say you don't.",
        "By morning the east stairs are closed. Someone posts your broadcast in the campus group chat with the caption \"stairwell collapse.\" You type back that nobody said it collapsed."
    ], [{ label: "Restart", nextScene: "start" }]),
    verified: new Scene("Verified broadcast", "Ending 3 of 3", "archive", [
        "The light goes green. In the archive, you find the original clip under the station engineer's name. She attached a maintenance ticket and a photo of water dripping over the east landing.",
        "You call campus security, go on air, and tell anyone listening to use the west doors. When the guard calls back, he's cleared the stairs. Over the phone, you can hear water hitting the steps."
    ], [{ label: "Restart", nextScene: "start" }])
};

// Each image has alternative text and a hint the player can reveal.
const sceneImages = {
    booth: ["Radio desk set to 91.7 FM", "The station log is one way to find a clue."],
    roof: ["Radio antenna on the station roof at night", "Follow the antenna connection to the receiver panel."],
    log: ["Station log showing channel 91.7", "The station log marks channel 91.7."],
    receiver: ["Radio receiver and numeric keypad", "The archive keypad takes three digits."],
    offline: ["Station monitor with a flat signal trace", "Restart to try a different route."],
    archive: ["Unlocked archive with a verified signal", "Restart to try a different route."]
};
