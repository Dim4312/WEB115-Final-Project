# The Last Broadcast

## Team Members and Roles

- **Dmytro Vizir (`Dim4312`)** — Repository setup, project planning, and README. Planned responsibilities include building the choice buttons and testing the routes and endings.
- **Abraham Bracho** — Role pending. I messaged Abraham to discuss the project and divide up the work. I'm still waiting for a reply.

## Application Overview

*The Last Broadcast* is a planned browser-based mystery set at a campus radio station. Minutes before midnight, the player picks up a warning recorded with tomorrow's date. The player can investigate inside the broadcast booth or climb to the rooftop antenna to trace the signal. The goal is to decide whether the warning is worth putting on the air.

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
    Roof --> Antenna[Inspect the antenna]
    Antenna -->|Trace the signal| Panel[Receiver panel]
    Antenna -->|Shut off the receiver| Silent[Ending 1 - Cut the signal]

    Log --> Review[Read the three-digit clue]
    Panel --> Review
    Review --> Keypad[Enter the archive code]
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
