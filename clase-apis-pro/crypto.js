/**
 * 💹 CRYPTO DASHBOARD LOGIC
 * Consumo de múltiples APIs y simulación de POST.
 */

const cryptoGrid = document.getElementById('cryptoGrid');
const refreshBtn = document.getElementById('refreshBtn');
const lastUpdateSpan = document.getElementById('lastUpdate');
const investForm = document.getElementById('investForm');
const formMsg = document.getElementById('formMsg');

// API de CoinGecko (Simple Price)
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true';

const fetchPrices = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Error obteniendo precios");

        const data = await response.json();
        renderStats(data);
        
        const now = new Date();
        lastUpdateSpan.innerText = `Actualizado: ${now.toLocaleTimeString()}`;

    } catch (error) {
        console.error(error);
        cryptoGrid.innerHTML = `<p class="error">⚠️ Reintente en un momento (Límite de API alcanzado)</p>`;
    }
};

const renderStats = (data) => {
    cryptoGrid.innerHTML = ''; // Limpiamos skeletons

    // Mapeamos los campos de la API a algo más amigable
    const coins = [
        { id: 'bitcoin', name: 'Bitcoin (BTC)', icon: '₿' },
        { id: 'ethereum', name: 'Ethereum (ETH)', icon: 'Ξ' },
        { id: 'solana', name: 'Solana (SOL)', icon: 'S' }
    ];

    coins.forEach(coin => {
        const price = data[coin.id].usd;
        const change = data[coin.id].usd_24h_change.toFixed(2);
        const isUp = change >= 0;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <span style="font-size: 1.5rem">${coin.icon}</span>
                <span class="change ${isUp ? 'up' : 'down'}">
                    ${isUp ? '▲' : '▼'} ${change}%
                </span>
            </div>
            <div style="color: gray; font-size: 0.9rem">${coin.name}</div>
            <div class="card-price">$${price.toLocaleString()}</div>
            <button onclick="alert('Funcionalidad de compra en desarrollo para ${coin.name}')">Comprar</button>
        `;
        cryptoGrid.appendChild(card);
    });
};

// SIMULACIÓN DE POST (Enviar datos a un servidor ficticio)
investForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('coinName').value;
    const amount = document.getElementById('coinAmount').value;

    formMsg.innerText = "⏳ Procesando inversión...";

    try {
        // Simulamos un POST real a JSONPlaceholder
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({ coin: name, investment: amount }),
            headers: { 'Content-Type': 'application/json' }
        });

        if (res.ok) {
            formMsg.innerHTML = `<span style="color: #10b981">✅ Inversión exitosa de $${amount} en ${name}</span>`;
            investForm.reset();
        }
    } catch (err) {
        formMsg.innerText = "❌ Falló el servidor";
    }
});

// Eventos
refreshBtn.addEventListener('click', fetchPrices);

// Carga inicial
fetchPrices();
// Auto-refresco cada 60 segundos
setInterval(fetchPrices, 60000);
