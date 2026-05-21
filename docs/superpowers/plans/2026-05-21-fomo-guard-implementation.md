# FOMO Guard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a serverless responsive FOMO Guard web app with four main self-check tools and a local records screen.

**Architecture:** Use a small vanilla HTML/CSS/JavaScript app. Keep decision rules in a pure JavaScript module so they can be tested with Node's built-in test runner, while the UI module handles navigation, forms, rendering, and localStorage.

**Tech Stack:** HTML, CSS, JavaScript ES modules, Node `node:test`, browser localStorage.

---

## File Structure

- `index.html`: App shell and module entry.
- `src/styles.css`: Responsive glassmorphism layout and component styles.
- `src/decisionLogic.js`: Pure functions for buy, sell, FOMO, split-buy, and pattern summary logic.
- `src/app.js`: Client-side navigation, form handling, rendering, and localStorage records.
- `tests/decisionLogic.test.js`: Behavior tests for the pure decision logic.
- `package.json`: Test script and ES module configuration.

## Tasks

### Task 1: Decision Logic Tests

- [ ] Add tests that define expected judgment outputs for sell checks, FOMO checks, and split-buy calculation.
- [ ] Run `npm test` and confirm it fails because `src/decisionLogic.js` does not exist yet.

### Task 2: Decision Logic Implementation

- [ ] Implement minimal pure functions in `src/decisionLogic.js`.
- [ ] Run `npm test` and confirm all tests pass.

### Task 3: App Shell and Styling

- [ ] Add `index.html`.
- [ ] Add responsive glassmorphism styles in `src/styles.css`.
- [ ] Confirm the page renders on desktop and mobile-sized viewports.

### Task 4: UI Behavior and Storage

- [ ] Add `src/app.js` with screen navigation, forms, result rendering, and localStorage save/load.
- [ ] Run `npm test`.
- [ ] Start a local static server and manually verify the app.

### Task 5: Final Verification

- [ ] Check mobile layout.
- [ ] Check result text avoids stock recommendation language.
- [ ] Check records persist after refresh.
