
# Bowling Alley Game

## Overview

This project is an interactive 3D bowling game built with React, Three.js, and the react-three-fiber and react-three/cannon libraries. It provides a realistic bowling experience with physics-based interactions, a scoring system, and a reset mechanism.

## Features

*   **3D Bowling Alley:** A complete 3D environment with a lane, a bowling ball, and ten pins.
*   **Golden Bowling Ball:** The bowling ball has a shiny, metallic gold finish for a premium look.
*   **Physics-based Gameplay:** The game uses the `react-three/cannon` physics engine to simulate realistic collisions between the ball and the pins.
*   **Dual-Control System:** The user can control the bowling ball using either the mouse or the keyboard.
    *   **Mouse:** Click and drag the ball to position and throw it. The cursor provides visual feedback (`grab`/`grabbing`).
    *   **Keyboard:** Use the arrow keys to move the ball left and right, and the spacebar to throw.
*   **Scoring System:** The game keeps track of the number of pins knocked down and displays the score on the screen.
*   **Custom Font:** The score is displayed using a custom-designed bitmap font for a unique visual style.
*   **Reset Mechanism:** A "Reset Pins" button allows the user to start a new frame at any time.

## Additional Features

*   AI Light Show
*   Pin-Collecting Animal
*   Bitmap Text
*   Factorial Spiral
*   Light Show
*   Lissajous Lab
*   Mobius Strip
*   MUI Showcase
*   Opposing Waves
*   Particle Fountain
*   Polygon Generator
*   Serpentine
*   Solar System
*   3D Cube
*   3D Cylinder
*   3D Ellipsoid
*   3D Pyramid
*   3D Sphere
*   3D Torus
*   Universal Wave Lab
*   Warp Speed

## Current Request: New Features

The user has requested the following new features to be added to the game:

1.  **Gutters:** Add gutters to the sides of the lane to control the ball and prevent it from falling off.
2.  **Ball Pickup and Throw:** Implement a mechanism for the user to "pick up" the bowling ball and throw it with more control. This has been implemented with a dual-control system (mouse and keyboard).
3.  **Pin-Collecting Animal:** Introduce an animated animal character that appears after a frame, collects the knocked-down pins, and stacks them, adding a fun and engaging visual element to the game.
4.  **Golden Bowling Ball:** The user requested to change the bowling ball color to gold. This has been implemented.

### Plan for Implementation

1.  **Add Gutters:** I will add two long, static physics bodies to the sides of the existing lane.
2.  **Implement Ball Pickup:** I have re-implemented a drag-and-throw mechanic for the bowling ball using mouse events, while retaining the keyboard controls.
3.  **Create Pin-Collecting Animal:**
    *   Find a suitable 3D model for the animal.
    *   Create an animation sequence for the animal to move, collect pins, and stack them.
    *   Implement the state management and logic to trigger the animal's appearance and actions upon a reset.
4.  **Golden Bowling Ball:** I have changed the `meshStandardMaterial` of the bowling ball to have a `color` of "gold" and a `metalness` of 0.5.
