/**
 * 🚀 LÓGICA DE LA APLICACIÓN
 * Aquí conectamos JavaScript con la API real.
 */

const grid = document.getElementById('charactersGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// 1. Función para obtener personajes (Fetch)
const getCharacters = async (name = "") => {
    try {
        // Limpiamos la rejilla y mostramos carga
        grid.innerHTML = '<div class="loader">Explorando el multiverso...</div>';
        
        const url = `https://rickandmortyapi.com/api/character/?name=${name}`;
        
        // El momento mágico: Pedimos los datos
        const response = await fetch(url);
        
        // Verificamos si la respuesta es correcta (status 200-299)
        if (!response.ok) {
            throw new Error("No se encontraron personajes");
        }

        const data = await response.json();
        
        // Pintamos los datos en pantalla
        renderCards(data.results);

    } catch (error) {
        grid.innerHTML = `<div class="loader">❌ Error: ${error.message}</div>`;
    }
};

// 2. Función para pintar las tarjetas en el HTML
const renderCards = (characters) => {
    grid.innerHTML = ""; // Limpiamos

    characters.forEach(char => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <img src="${char.image}" alt="${char.name}">
            <div class="card-info">
                <h3>${char.name}</h3>
                <div class="status">
                    <span class="circle ${char.status}"></span>
                    ${char.status} - ${char.species}
                </div>
                <p style="font-size: 0.8rem; margin-top: 10px; opacity: 0.7;">
                    Origen: ${char.origin.name}
                </p>
            </div>
        `;
        grid.appendChild(card);
    });
};

// 3. Eventos
searchBtn.addEventListener('click', () => {
    getCharacters(searchInput.value);
});

// Buscar al presionar Enter
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getCharacters(searchInput.value);
    }
});

// Carga inicial
getCharacters();
