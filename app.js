"use strict";

// NEXORA GAME DATABASE
const games = [
  { id: 1, title: "Subnautica", genre: "Survival", platforms: ["PC", "PlayStation", "Xbox", "Nintendo"], description: "Explore an alien ocean and uncover its secrets.", emoji: "🌊" },
  { id: 2, title: "No Man's Sky", genre: "Exploration", platforms: ["PC", "PlayStation", "Xbox", "Nintendo"], description: "Explore an almost endless universe.", emoji: "🚀" },
  { id: 3, title: "Minecraft", genre: "Sandbox", platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"], description: "Build, explore and create your own world.", emoji: "⛏️" },
  { id: 4, title: "Hollow Knight", genre: "Adventure", platforms: ["PC", "PlayStation", "Xbox", "Nintendo"], description: "Explore a mysterious underground kingdom.", emoji: "⚔️" },
  { id: 5, title: "The Witcher 3", genre: "RPG", platforms: ["PC", "PlayStation", "Xbox", "Nintendo"], description: "Experience a massive fantasy adventure.", emoji: "🐺" },
  { id: 6, title: "Stardew Valley", genre: "Simulation", platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"], description: "Build a farm and discover a peaceful world.", emoji: "🌱" },
  { id: 7, title: "Genshin Impact", genre: "RPG", platforms: ["PC", "PlayStation", "Mobile"], description: "Explore a beautiful fantasy world.", emoji: "✨" },
  { id: 8, title: "Fortnite", genre: "Action", platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"], description: "Jump into a constantly changing game world.", emoji: "🎯" },
  { id: 9, title: "Terraria", genre: "Sandbox", platforms: ["PC", "PlayStation", "Xbox", "Nintendo", "Mobile"], description: "Dig, build and discover hidden treasures.", emoji: "🪓" },
  { id: 10, title: "Animal Crossing: New Horizons", genre: "Simulation", platforms: ["Nintendo"], description: "Create your own island getaway.", emoji: "🏝️" }
];

const STORAGE_KEY = "nexora-library";

const gameGrid = document.getElementById("gameGrid");
const libraryGrid = document.getElementById("libraryGrid");
const searchInput = document.getElementById("gameSearch");
const genreFilter = document.getElementById("genreFilter");
const platformFilter = document.getElementById("platformFilter");
const gameCount = document.getElementById("gameCount");

function getLibrary() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveLibrary(library) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
}

function createGameCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";

  const art = document.createElement("div");
  art.className = "game-art";
  art.textContent = game.emoji;

  const info = document.createElement("div");
  info.className = "game-info";

  const title = document.createElement("h3");
  title.textContent = game.title;

  const genre = document.createElement("p");
  genre.textContent = game.genre;

  const description = document.createElement("p");
  description.textContent = game.description;

  const platforms = document.createElement("p");
  platforms.textContent = game.platforms.join(" • ");

  const button = document.createElement("button");
  const inLibrary = getLibrary().includes(game.id);

  button.className = "library-button";
  button.textContent = inLibrary ? "✓ In Library" : "+ Add to Library";
  button.addEventListener("click", () => {
    toggleLibrary(game.id);
  });

  info.append(title, genre, description, platforms, button);
  card.append(art, info);

  return card;
}

function renderGames() {
  if (!gameGrid) return;

  const search = searchInput?.value.toLowerCase().trim() || "";
  const genre = genreFilter?.value || "All";
  const platform = platformFilter?.value || "All";

  const filteredGames = games.filter(game => {
    const matchesSearch =
      game.title.toLowerCase().includes(search) ||
      game.description.toLowerCase().includes(search) ||
      game.genre.toLowerCase().includes(search);

    const matchesGenre = genre === "All" || game.genre === genre;
    const matchesPlatform =
      platform === "All" || game.platforms.includes(platform);

    return matchesSearch && matchesGenre && matchesPlatform;
  });

  gameGrid.replaceChildren();

  filteredGames.forEach(game => {
    gameGrid.appendChild(createGameCard(game));
  });

  if (gameCount) {
    gameCount.textContent = `${filteredGames.length} games found`;
  }

  if (filteredGames.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No games found. Try another search.";
    gameGrid.appendChild(empty);
  }
}

function renderLibrary() {
  if (!libraryGrid) return;

  const library = getLibrary();
  const savedGames = games.filter(game => library.includes(game.id));

  libraryGrid.replaceChildren();

  savedGames.forEach(game => {
    libraryGrid.appendChild(createGameCard(game));
  });

  if (savedGames.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "Your library is empty. Add some games!";
    libraryGrid.appendChild(empty);
  }
}

function toggleLibrary(id) {
  const library = getLibrary();
  const updated = library.includes(id)
    ? library.filter(gameId => gameId !== id)
    : [...library, id];

  saveLibrary(updated);
  renderGames();
  renderLibrary();
}

searchInput?.addEventListener("input", renderGames);
genreFilter?.addEventListener("change", renderGames);
platformFilter?.addEventListener("change", renderGames);

renderGames();
renderLibrary();

console.log("NEXORA is ready!");
