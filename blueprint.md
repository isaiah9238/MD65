# Project Blueprint

## Overview

This project is a React-based web application that showcases various interactive components and features. It's designed to be a playground for exploring different front-end technologies and design patterns.

## Current Features

### Component Showcase

*   A page that displays a collection of Material-UI components.
*   Serves as a reference for the available UI elements and their usage.

### Interactive Light Show

*   A simple light show with a grid of lights that change color.
*   The animation is currently basic and lacks engagement.

## New Feature: Generative AI Light Show

### Overview

A generative AI light show that communicates with the user through a series of lights. The user starts with one light and acquires more as they successfully communicate with the AI.

### Plan

1.  **Create a new page:**
    *   `src/pages/AiLightShow.tsx`
    *   `src/pages/AiLightShow.css`
2.  **Add navigation:**
    *   Update `src/App.tsx` to include a route to the new page.
3.  **Build the UI:**
    *   Create a container for the lights.
    *   Add a text input for the user to communicate with the AI.
    *   Add a button to submit the user's input.
4.  **Implement the AI logic:**
    *   Create a state management system to track the lights, level, and user input.
    *   Develop a "light code" that the AI will use to communicate.
    *   Implement a progression system that adds more lights as the user successfully communicates with the AI.
5.  **Styling:**
    *   Use a dark theme to make the lights stand out.
    *   Add a "glowing" effect to the lights.
    *   Use CSS transitions to create smooth animations.