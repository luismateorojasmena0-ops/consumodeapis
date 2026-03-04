const searchBtn = document.getElementById('searchBtn');
const pokemonNameInput = document.getElementById('pokemonName');
const pokemonCard = document.getElementById('pokemonCard');

searchBtn.addEventListener('click', () => {
    const name = pokemonNameInput.value.toLowerCase().trim();
    if(name) {
        fetchPokemon(name);
    }
});

async function fetchPokemon(name) {
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
    try {
        const res = await fetch(url);
        if(!res.ok) {
            pokemonCard.innerHTML = `<p class="text-danger">Pokémon no encontrado</p>`;
            return;
        }
        const data = await res.json();
        displayPokemon(data);
    } catch (error) {
        pokemonCard.innerHTML = `<p class="text-danger">Error al buscar Pokémon</p>`;
    }
}

function displayPokemon(pokemon) {
    const abilities = pokemon.abilities.map(a => a.ability.name).join(', ');
    const types = pokemon.types.map(t => t.type.name).join(', ');

    pokemonCard.innerHTML = `
        <div class="col">
            <div class="card text-center p-3 bg-white">
                <h2 class="card-title text-capitalize">${pokemon.name}</h2>
                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="card-img-top">
                <div class="card-body">
                    <p><strong>Tipo:</strong> ${types}</p>
                    <p><strong>Habilidades:</strong> ${abilities}</p>
                    <p><strong>Altura:</strong> ${pokemon.height}</p>
                    <p><strong>Peso:</strong> ${pokemon.weight}</p>
                </div>
            </div>
        </div>
    `;
}