import { pokemons } from './pokemons.js';

const pokemonContainer = document.getElementById('pokemon-container');
const searchBtn = document.getElementById('search-btn');
const searchPok = document.querySelector('#searchPokemon');
const selectAZ = document.querySelector("#ab");
const selectKG = document.querySelector("#kg");
const closeBtn = document.querySelector('#close');
const infoPok = document.querySelector('#infoPok');

function displayPokemons(pokemonList = pokemons) {
    pokemonContainer.innerHTML = '';

    pokemonList.map((pokemon, index) => {
        const card = document.createElement('div');
        card.className = 'pokemon-card flex flex-col justify-center items-center';

        card.innerHTML = `
      <img class="mx-auto" src=${pokemon.img} alt="">
      <h2>${pokemon.name}</h2>
      <p><strong>Turi:</strong> ${pokemon.type.join(', ')}</p>
      <p><strong>Vazni:</strong> ${pokemon.weight}</p>
      <p><strong>Candy:</strong> ${pokemon.candy_count || "Yo'q"}</p>
      <p><strong>Zaif tomonlari:</strong> ${pokemon.weaknesses.join(', ')}</p>
    `;
        let infoBtn = document.createElement('button')
        infoBtn.innerHTML = "more info"
        infoBtn.className = "bg-green-400 mt-4 rounded-lg px-6 py-2 text-2xl"
        infoBtn.addEventListener('click', () => infoDataPokemons(index))

        pokemonContainer.appendChild(card);
        card.append(infoBtn)
        infoPok.append(card)


        pokemonContainer.appendChild(card);
    });
}

function infoDataPokemons(id) {
    console.log(id);
    infoPok.innerHTML = ''
    infoPok.classList.add('flex')
    infoPok.classList.remove('hidden')
    const card = document.createElement('div');
    card.className = 'pokemon-card flex flex-col justify-center items-center w-[100vh] fixed';


    card.innerHTML = `
     <img class="mx-auto" src=${pokemons[id].img} alt="">
      <h2>${pokemons[id].name}</h2>
      <p><strong>Turi:</strong> ${pokemons[id].type.join(', ')}</p>
      <p><strong>Vazni:</strong> ${pokemons[id].weight}</p>
      <p><strong>Candy:</strong> ${pokemons[id].candy_count || "Yo'q"}</p>
      <p><strong>Zaif tomonlari:</strong> ${pokemons[id].weaknesses.join(', ')}</p>
    `
    
    infoPok.append(card)

}

function searchPokemon()     {
    const searchTerm = searchPok.value.toLowerCase();
    const filtered = pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm)
    );
    displayPokemons(filtered);
}

selectAZ.addEventListener("change", () => {
    if (selectAZ.value === "az") {
        pokemons.sort((a, b) => a.name.localeCompare(b.name));
    } else if (selectAZ.value === "za") {
        pokemons.sort((a, b) => b.name.localeCompare(a.name));
    }
    displayPokemons();
});

selectKG.addEventListener('change', () => {
    if (selectKG.value === "up") {
        pokemons.sort((a, b) => {
            return parseFloat(b.weight.replace("kg", "").trim()) - parseFloat(a.weight.replace("kg", "").trim())
        })
    } else if (selectKG.value === "down") {
        pokemons.sort((a, b) => {
            return parseFloat(a.weight.replace("kg", "").trim()) - parseFloat(b.weight.replace("kg", "").trim())
        })
    }
    displayPokemons()
})

searchBtn.addEventListener('click', searchPokemon)

displayPokemons();

infoPok.addEventListener('click', () => {
    infoPok.classList.add('hidden')
}
)