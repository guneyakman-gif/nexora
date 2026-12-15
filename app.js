
"use strict";

// NEXORA — Main application
// Current version: 1.0

const NEXORA = {
  name: "NEXORA",
  version: "1.0.0",

  games: [
    {
      id: 1,
      name: "Subnautica",
      genre: "Survival",
      platform: "PC / Console"
    },
    {
      id: 2,
      name: "No Man's Sky",
      genre: "Exploration",
      platform: "PC / Console"
    },
    {
      id: 3,
      name: "Hollow Knight",
      genre: "Adventure",
      platform: "PC / Console"
    },
    {
      id: 4,
      name: "Minecraft",
      genre: "Sandbox",
      platform: "PC / Console"
    },
    {
      id: 5,
      name: "The Witcher 3",
      genre: "RPG",
      platform: "PC / Console"
    },
    {
      id: 6,
      name: "Stardew Valley",
      genre: "Simulation",
      platform: "PC / Console"
    }
  ]
};

console.log(
  `${NEXORA.name} v${NEXORA.version} initialized.`
);

console.log(
  `${NEXORA.games.length} games loaded.`
);
