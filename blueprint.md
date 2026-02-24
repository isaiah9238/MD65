# Project Blueprint

## Overview

This project is a React-based web application that showcases various interactive components and features. It's designed to be a playground for exploring different front-end technologies, design patterns, and 3D visualizations using Three.js. The application now features a modern, intuitive, and visually appealing user interface.

## Implemented Features

### UI/UX Redesign

*   **Modern Navigation:** A sleek, icon-based sidebar provides intuitive navigation.
*   **Enhanced Visuals:** The application uses the Roboto font, a subtle background texture, and a refined color palette for a professional look and feel.
*   **Improved Layout:** The main layout has been updated for better spacing and responsiveness.
*   **Interactive Elements:** Interactive elements like sliders have a "glow" effect on hover for a more dynamic user experience.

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
*   **3D Cylinder:** A rotating wireframe cylinder.
*   **3D Pyramid:** A rotating pyramid with adjustable sides, base size, and height.
*   **Solar System:** An interactive 3D model of the solar system, with orbiting and rotating planets.
*   **Serpentine:** A long, serpentine-like object with tapered ends that moves around the viewport with alternating purple and yellow segments.
*   **Particle Fountain:** An interactive 3D particle fountain with adjustable particle count, color, and strength.

## Current Plan

### Add Particle Fountain Visualization

1.  **Create Component and Styling:** Create a new React component `ParticleFountain.tsx` and a corresponding CSS file `ParticleFountain.css` to style the component and its interactive controls.
2.  **Implement Particle System:** Use `three.js` to create a particle system to manage thousands of individual particles, each with its own position, velocity, and lifespan.
3.  **Simulate Physics:** In the animation loop, update the position of each particle based on a simulated gravity effect, causing the particles to rise and fall like a real fountain.
4.  **Add Interactivity:** Implement a control panel with sliders and a color picker to allow real-time customization of the particle count, color, and fountain strength.
5.  **Integrate with Router:** Add a new route in `App.tsx` for the `/particle-fountain` path.
6.  **Update Navigation:** Add a navigation link to the new "Particle Fountain" page in the sidebar, using a unique icon from `react-icons`.
7.  **Update Blueprint:** Document the new feature in this `blueprint.md` file.