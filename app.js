"use strict";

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

document.addEventListener("DOMContentLoaded", () => {
  const gameGrid = document.getElementById("gameGrid");
  const libraryGrid = document.getElementById("libraryGrid");
  const searchInput = document.getElementById("gameSearch");
  const genreFilter = document.getElementById("genreFilter");
  const platformFilter = document.getElementById("platformFilter");
  const gameCount = document.getElementById("gameCount");

  if (!gameGrid || !libraryGrid) {
    console.error("NEXORA: Game grid elements are missing.");
    return;
  }

  function getLibrary() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function createCard(game) {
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
    button.className = "library-button";
    button.type = "button";

    function updateButton() {
      button.textContent = getLibrary().includes(game.id)
        ? "✓ In Library"
        : "+ Add to Library";
    }

    updateButton();

    button.addEventListener("click", () => {
      const library = getLibrary();

      const updated = library.includes(game.id)
        ? library.filter(id => id !== game.id)
        : [...library, game.id];

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error("Could not save library:", error);
      }

      renderGames();
      renderLibrary();
    });

    info.append(title, genre, description, platforms, button);
    card.append(art, info);

    return card;
  }

  function renderGames() {
    const search = (searchInput?.value || "").trim().toLowerCase();
    const genre = (genreFilter?.value || "all").toLowerCase();
    const platform = (platformFilter?.value || "all").toLowerCase();

    const filtered = games.filter(game => {
      const matchesSearch =
        game.title.toLowerCase().includes(search) ||
        game.description.toLowerCase().includes(search) ||
        game.genre.toLowerCase().includes(search);

      const matchesGenre =
        genre === "all" || game.genre.toLowerCase() === genre;

      const matchesPlatform =
        platform === "all" ||
        game.platforms.some(item => item.toLowerCase() === platform);

      return matchesSearch && matchesGenre && matchesPlatform;
    });

    gameGrid.replaceChildren();

    filtered.forEach(game => gameGrid.appendChild(createCard(game)));

    if (gameCount) {
      gameCount.textContent = `${filtered.length} games found`;
    }

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "No games found. Try another search or filter.";
      gameGrid.appendChild(empty);
    }
  }

  function renderLibrary() {
    const library = getLibrary();
    const savedGames = games.filter(game => library.includes(game.id));

    libraryGrid.replaceChildren();

    savedGames.forEach(game => libraryGrid.appendChild(createCard(game)));

    if (savedGames.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Your library is empty. Add some games!";
      libraryGrid.appendChild(empty);
    }
  }

  searchInput?.addEventListener("input", renderGames);
  genreFilter?.addEventListener("change", renderGames);
  platformFilter?.addEventListener("change", renderGames);

  renderGames();
  renderLibrary();

  console.log("NEXORA loaded successfully:", games.length, "games");
});
