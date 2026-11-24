# WEB-115 Final Project

## Team Members and Roles

- **Dmytro Vizir (`Dim4312`)** — Repository setup, project planning, and README. Planned responsibilities include implementing and testing the game's choices and navigation.
- **Teammate** — Role pending. I reached out to discuss the project and divide up the work. I'm still waiting for a reply.

## Application Overview

This project is a browser-based choose-your-own-adventure game. The player reads a scene, looks at its image, and chooses what to do next. The first choice splits the story into two main routes. Some choices lead straight to an ending. One route offers a clue that the player can use to answer a question and reach a different ending.

- Click a choice button to move to the next scene. The scene text and available choices change as you play.
- On the question screen, type an answer and submit it. You can try again or leave the question if your answer is incorrect.
- After any ending, choose **Restart** to return to the first scene and try a different route.

The story title, setting, and scene details are pending. The chart below shows the planned gameplay paths.

## Story Flowchart

```mermaid
flowchart TD
    Start[Opening scene] -->|First choice| A[Route A]
    Start -->|Second choice| B[Route B]

    A -->|Investigate| A1[Find a clue]
    A -->|Continue| A2[Continue without the clue]
    B -->|Explore| B1[Explore the alternate route]
    B -->|Leave| B2[Leave the alternate route]

    A1 --> Review[Review the clue]
    Review --> Question[Enter an answer]
    Question -->|Correct| End3[Ending 3]
    Question -->|Incorrect| Retry[Try again or leave]
    Retry -->|Try again| Question
    Retry -->|Leave| End2[Ending 2]

    A2 --> End1[Ending 1]
    B1 -->|Continue| End1
    B1 -->|Turn back| End2
    B2 --> End2

    End1 -->|Restart| Start
    End2 -->|Restart| Start
    End3 -->|Restart| Start
```
