
"use strict";

// NEXORA GAME DATABASE

const games = [
  {
    id: 1,
    title: "Subnautica",
    genre: "Survival",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    description: "Explore an alien ocean and uncover its secrets.",
    emoji: "🌊"
  },
  {
    id: 2,
    title: "No Man's Sky",
    genre: "Exploration",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    description: "Explore an almost endless universe.",
    emoji: "🚀"
  },
  {
    id: 3,
    title: "Minecraft",
    genre: "Sandbox",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"],
    description: "Build, explore and create your own world.",
    emoji: "⛏️"
  },
  {
    id: 4,
    title: "Hollow Knight",
    genre: "Adventure",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    description: "Explore a mysterious underground kingdom.",
    emoji: "⚔️"
  },
  {
    id: 5,
    title: "The Witcher 3",
    genre: "RPG",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    description: "Experience a massive fantasy adventure.",
    emoji: "🐺"
  },
  {
    id: 6,
    title: "Stardew Valley",
    genre: "Simulation",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"],
    description: "Build a farm and discover a peaceful world.",
    emoji: "🌱"
  },
  {
    id: 7,
    title: "Genshin Impact",
    genre: "RPG",
    platforms: ["PC", "PlayStation", "Mobile"],
    description: "Explore a beautiful fantasy world.",
    emoji: "✨"
  },
  {
    id: 8,
    title: "Fortnite",
    genre: "Action",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"],
    description: "Jump into a constantly changing game world.",
    emoji: "🎯"
  },
  {
    id: 9,
    title: "Terraria",
    genre: "Sandbox",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"],
    description: "Dig, build and discover hidden treasures.",
    emoji: "🪓"
  },
  {
    id: 10,
    title: "Animal Crossing: New Horizons",
    genre: "Simulation",
    platforms: ["Nintendo"],
    description: "Create your own island getaway.",
    emoji: "🏝️"
  }
];

// Personal library stored in this browser
const STORAGE_KEY = "nexora-library";

function getLibrary() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveGame(id) {
  const library = getLibrary();

  if (library.includes(id)) {
    const updated = library.filter(gameId => gameId !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return false;
  }

  library.push(id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
  return true;
}

console.log("NEXORA database loaded:", games.length, "games");
