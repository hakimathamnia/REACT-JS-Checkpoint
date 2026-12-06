# REACT JS Checkpoint

First contact with React — GOMYCODE checkpoint (Front End Development : React JS Fundamentals).

**Author:** Hakim Athamnia — [github.com/hakimathamnia](https://github.com/hakimathamnia)

## What the app does

A single page built with **React** and **React-Bootstrap** that contains:

- a responsive **Navbar** (collapses into a menu on small screens)
- a **heading** with a short subtitle
- **3 Cards** generated from an array with `map()`

## Project structure

```
src/
├── App.js              # App component (fragment > div.App > Navbar, heading, cards)
├── index.js            # Entry point, imports Bootstrap CSS
└── reportWebVitals.js
```

## What I practiced

- Creating a project with `npx create-react-app`
- Installing and importing `react-bootstrap` and `bootstrap`
- Using a **React Fragment** (`<>...</>`) to return several elements without adding an extra node to the DOM
- Using React-Bootstrap components: `Navbar`, `Nav`, `Container`, `Row`, `Col`, `Card`, `Button`
- Rendering a list with `map()` and the `key` prop

## Run the project

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).
