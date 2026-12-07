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
        "You are closing up the campus radio station when the emergency receiver crackles to life. A calm voice reads a warning about the old science building and then gives the date: tomorrow.",
        "The recording ends with a station ID you have never heard, and the signal light keeps blinking. Midnight is eight minutes away.",
        "Where do you start?"
    ], [
        { label: "Go inside to the booth", nextScene: "booth" },
        { label: "Climb to the rooftop", nextScene: "roof" }
    ]),
    booth: new Scene("Broadcast booth", "Campus radio station", "booth", [
        "The booth smells like old coffee and warm electronics. The recording is still loaded on the broadcast desk, ready to go out with one button.",
        "On the shelf, the station log sits open. Engineers write every access code and signal change in it."
    ], [
        { label: "Look for a clue in the log", nextScene: "log" },
        { label: "Handle the signal now", nextScene: "desk" }
    ]),
    roof: new Scene("Rooftop", "Above the station", "roof", [
        "Cold wind hits you as you push open the roof door. The station antenna hums against the night sky, louder than it should.",
        "A thick cable runs from the antenna down to a weatherproof receiver box."
    ], [{ label: "Inspect the antenna", nextScene: "antenna" }]),
    log: new Scene("Station log", "Campus radio station", "log", [
        "You flip past weeks of song lists and weather reports. Near the back, a sticky note is taped to the page.",
        "It reads: \"Archive keypad: our channel number, no decimal.\""
    ], [{ label: "Read the note closely", nextScene: "clue" }]),
    desk: new Scene("Broadcast desk", "Campus radio station", "booth", [
        "Your hand hovers over the board. The warning could be a prank, a glitch, or something real.",
        "You could listen to the whole recording before deciding, or kill the signal and go home."
    ], [
        { label: "Listen first", nextScene: "preview" },
        { label: "Cut the signal", nextScene: "silent" }
    ]),
    antenna: new Scene("Receiving antenna", "Above the station", "roof", [
        "The antenna is pulling in a signal on the station's own frequency, but nobody else on campus is transmitting tonight.",
        "You can follow the cable to the receiver box, or flip the breaker and shut the whole thing down."
    ], [
        { label: "Trace the signal", nextScene: "panel" },
        { label: "Shut off the receiver", nextScene: "silent" }
    ]),
    panel: new Scene("Receiver panel", "Above the station", "receiver", [
        "Inside the receiver box, a faded label is stuck to the door. Someone wrote the archive access hint here in case they got locked out.",
        "It reads: \"Archive keypad: our channel number, no decimal.\""
    ], [{ label: "Read the label closely", nextScene: "clue" }]),
    clue: new Scene("Archive access clue", "Station records", "log", [
        "The station broadcasts on 91.7 FM. Take away the decimal point and you get a three-digit code.",
        "The archive keeps a copy of every recording the station has ever received. If this warning is real, the archive can prove where it came from.",
        "The clue has been added to your list below."
    ], [{ label: "Go to the archive keypad", nextScene: "keypad" }]),
    keypad: new Scene("Archive keypad", "Station archive", "receiver", [
        "A metal door with a small keypad guards the station archive. A red light waits for a code.",
        "Enter the three-digit archive code."
    ], []),
    retry: new Scene("Code rejected", "Station archive", "receiver", [
        "The keypad buzzes and the light stays red. Wrong code.",
        "The clock says 11:58. You can try again, or give up on the archive and go listen to the recording."
    ], [
        { label: "Try again", nextScene: "keypad" },
        { label: "Leave the keypad", nextScene: "preview" }
    ]),
    preview: new Scene("Recording preview", "Broadcast desk", "booth", [
        "You put on headphones and play the full recording. The voice sounds like someone from the station, but you can't place it.",
        "Without the archive, you have no way to check where it came from. It is 11:59.",
        "Do you put it on the air?"
    ], [
        { label: "Air the warning", nextScene: "unverified" },
        { label: "Cut the signal", nextScene: "silent" }
    ]),
    silent: new Scene("Signal cut", "Ending 1 of 3", "offline", [
        "The signal light goes dark and the station falls silent. Midnight passes with only the hum of the heater.",
        "You will never know if the warning was real. Tomorrow, you find yourself checking the news more than usual."
    ], [{ label: "Restart", nextScene: "start" }]),
    unverified: new Scene("Unverified broadcast", "Ending 2 of 3", "booth", [
        "You push the fader up and the warning goes out across campus at midnight.",
        "By morning, the science building is closed and everyone is talking about it. But nobody, including you, can say where the message came from."
    ], [{ label: "Restart", nextScene: "start" }]),
    verified: new Scene("Verified broadcast", "Ending 3 of 3", "archive", [
        "The light turns green and the archive door clicks open. The same recording is in the files, logged by the station's own engineer and marked urgent.",
        "Now you know the source. You air the warning at midnight with the facts to back it up, and campus security closes the old science building before anyone gets hurt."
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
