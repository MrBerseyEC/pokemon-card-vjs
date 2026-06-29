// ─── State ───────────────────────────────────────────────────────────────────
// TODO: declare allPokemon (empty array), current (start at -1), updating (false)


// ─── DOM References ──────────────────────────────────────────────────────────
const loadBtn = document.getElementById("load-pokemon");
const prevBtn = document.getElementById("prev-pokemon");
const nextBtn = document.getElementById("next-pokemon");

const pokemonIdEl       = document.getElementById("pokemon-id");
const pokemonNameEl     = document.getElementById("pokemon-name");
const pokemonImgEl      = document.getElementById("pokemon-img");
const pokemonTypesEl    = document.getElementById("pokemon-types");
const pokemonBaseExpEl  = document.getElementById("pokemon-base-exp");
const pokemonHeightEl   = document.getElementById("pokemon-height");
const pokemonWeightEl   = document.getElementById("pokemon-weight");
const pokemonAbilitiesEl = document.getElementById("pokemon-abilities");
const pokemonStatsEl    = document.getElementById("pokemon-stats");
const pokemonCryBtn     = document.getElementById("pokemon-cry");

// ─── Helper: stat name labels ─────────────────────────────────────────────────
const STAT_LABELS = {
    hp: "HP",
    attack: "ATK",
    defense: "DEF",
    "special-attack": "SP.ATK",
    "special-defense": "SP.DEF",
    speed: "SPD",
};

// ─── Provided helper functions ────────────────────────────────────────────────

// Sets an element's text to a zero-padded ID, e.g. "#007"
function setIdText(el, value) {
    el.innerText = `#${String(value).padStart(3, "0")}`;
}

// Sets an element's innerHTML to a row of type badge <span>s
// types: pokemon.types  (array of { type: { name: string } })
function setTypesHTML(el, types) {
    el.innerHTML = types
        .map(t => `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`)
        .join("");
}

// Sets an element's text to a comma-separated list of abilities
// abilities: pokemon.abilities  (array of { ability: { name }, is_hidden })
function setAbilitiesText(el, abilities) {
    el.innerText = abilities
        .map(a => a.is_hidden ? `${a.ability.name} (hidden)` : a.ability.name)
        .join(", ");
}

// Sets an element's innerHTML to a grid of stat rows with progress bars
// stats: pokemon.stats  (array of { stat: { name }, base_stat })
function setPokemonStatsHTML(el, stats) {
    el.innerHTML = stats.map(s => {
        const pct = Math.round((s.base_stat / 255) * 100);
        const label = STAT_LABELS[s.stat.name] || s.stat.name;
        return `<div class="stat-row">
            <span class="stat-name">${label}</span>
            <span class="stat-val">${s.base_stat}</span>
            <div class="stat-bar"><div class="stat-fill" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");
}

// ─── TODO: fetchCurrentPokemon ────────────────────────────────────────────────
// Fetch the full data for allPokemon[current] using fetch() and its .url
// property. Store the result back into allPokemon[current] and mark it as
// loaded (add a `loaded: true` property).
async function fetchCurrentPokemon() {
    // TODO
}

// ─── TODO: updatePokemonData ──────────────────────────────────────────────────
// 1. Guard against concurrent updates using the `updating` flag.
// 2. If allPokemon[current] hasn't been loaded yet, call fetchCurrentPokemon().
// 3. Use the helper functions above to populate every element on the card:
//    pokemonIdEl, pokemonNameEl, pokemonImgEl (src), pokemonCryBtn (disabled),
//    pokemonTypesEl, pokemonBaseExpEl, pokemonHeightEl, pokemonWeightEl,
//    pokemonAbilitiesEl, pokemonStatsEl.
async function updatePokemonData() {
    // TODO
}

// ─── TODO: navigate ───────────────────────────────────────────────────────────
// Move `current` forward (+1) or backward (-1) through allPokemon, wrapping
// around at the ends, then call updatePokemonData().
async function navigate(direction) {
    // TODO
}

// ─── TODO: Event handlers ─────────────────────────────────────────────────────

// loadBtn: fetch the first 100 Pokémon from
//   https://pokeapi.co/api/v2/pokemon?limit=100
// Store the results in allPokemon (each item needs a `loaded: false` flag).
// Set current to 0, call updatePokemonData(), remove the load button, enable
// the prev/next buttons, and show an alert: "Successfully Loaded Pokémon!"
loadBtn.onclick = async () => {
    // TODO
};

// prevBtn / nextBtn: call navigate with the right direction
prevBtn.onclick = () => { /* TODO */ };
nextBtn.onclick = () => { /* TODO */ };

// pokemonCryBtn: play the current Pokémon's cry.
// The audio URL is at allPokemon[current].cries.latest
// Tip: create an Audio object, set its src, reset currentTime to 0, then play.
pokemonCryBtn.onclick = () => {
    // TODO
};
