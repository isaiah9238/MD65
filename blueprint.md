# Project Blueprint

## Overview

This project is a React-based web application that showcases various interactive components and features. It's designed to be a playground for exploring different front-end technologies, design patterns, and 3D visualizations using Three.js.

## Implemented Features

### Component Showcase

*   A page that displays a collection of Material-UI components.
*   Serves as a reference for the available UI elements and their usage.

### Interactive Light Show

*   A grid of lights with several animation patterns:
    *   **Random:** Lights turn on and off randomly.
    *   **Wave:** A sine wave pattern flows across the grid.
    *   **Pulse:** All lights pulse in unison.
    *   **Rain:** Lights "drip" down the grid.
*   Controls to pause and clear the animations.

### Generative AI Light Show

*   A generative AI light show that communicates with the user through a series of lights. The user starts with one light and acquires more as they successfully communicate with the AI.

### Mathematical Visualizations

*   **Alternating Sine Waves:** A visualization of two sine waves and a cosine wave moving in opposite directions. Includes a feature to record the animation and download it as a video.
*   **Factorial Spiral:** An interactive visualization of a factorial spiral.
*   **Polygon Generator:** An interactive tool for generating regular polygons.
*   **Lissajous Lab:** An interactive laboratory for exploring Lissajous curves.
*   **Universal Wave Lab:** A laboratory for exploring wave functions.

### 3D Visualizations

*   **3D Cube:** A rotating wireframe cube.
*   **3D Sphere:** A rotating wireframe sphere.
*   **3D Torus:** A rotating wireframe torus.
*   **3D Ellipsoid:** A rotating wireframe ellipsoid.
*   **Mobius Strip:** A rotating wireframe Mobius strip.
*   **3D Tube:** A rotating wireframe tube with adjustable inner radius, outer radius, and length.

## Current Plan

### Add 3D Tube Visualization

1.  **Create Component:** Create a new React component `ThreeDeeCylinder.tsx` for the 3D tube visualization.
2.  **Implement 3D Scene:** Use `three.js` to render a tube.
3.  **Add Controls:** Include sliders to adjust the inner radius, outer radius, and length of the tube.
4.  **Add Styling:** Create a corresponding CSS file `ThreeDeeCylinder.css`.
5.  **Integrate with Router:** Add a new route in `App.tsx` for the component.
6.  **Update Home Page:** Add a navigation link to the new 3D Tube page on the home page.
7.  **Update Blueprint:** Document the new feature in this `blueprint.md` file.
