/**
 * 🧪 LABORATORIO DE APIS: 4 EJEMPLOS RÁPIDOS
 * Copia y pega estos códigos en tu consola o pruébalos en un script.js
 */

// --- 1. GENERADOR DE CONSEJOS (La más simple) ---
// Ideal para: Principiantes totales.
const obtenerConsejo = async () => {
    const res = await fetch('https://api.adviceslip.com/advice');
    const { slip } = await res.json();
    console.log("💡 CONSEJO DEL DÍA:", slip.advice);
};


// --- 2. NASA: FOTO DEL DÍA ---
// Ideal para: Manejar fechas e imágenes de alta calidad.
const verEspacio = async (fecha = "2023-10-31") => {
    const API_KEY = 'DEMO_KEY'; // NASA nos regala esta para pruebas
    const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${fecha}`);
    const data = await res.json();
    
    console.log("🚀 TÍTULO:", data.title);
    console.log("🖼️ URL IMAGEN:", data.url);
    console.log("📖 EXPLICACIÓN:", data.explanation);
};


// --- 3. REPRODUCCIÓN DE PERROS (Dog CEO API) ---
// Ideal para: Mostrar listas y selecciones dinámicas.
const obtenerRazas = async () => {
    const res = await fetch('https://dog.ceo/api/breeds/list/all');
    const data = await res.json();
    const razas = Object.keys(data.message);
    console.log("🐕 5 RAZAS AL AZAR:", razas.slice(0, 5));
};


// --- 4. CLIMA POR CIUDAD (OpenWeatherMap) ---
// Nota: Requiere API KEY (puedes registrarte gratis)
const obtenerClima = async (ciudad) => {
    const API_KEY = 'bd5e378503939dec92455b8813444635'; // Llave de ejemplo (puede expirar)
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`);
        const data = await res.json();
        
        if(data.cod === "404") throw new Error("Ciudad no encontrada");

        console.log(`🌡️  Clima en ${data.name}: ${data.main.temp}°C`);
        console.log(`☁️  Estado: ${data.weather[0].description}`);
    } catch (e) {
        console.log("❌ Error:", e.message);
    }
};

// PRUEBAS DE LABORATORIO:
// obtenerConsejo();
// verEspacio("2024-01-01");
// obtenerRazas();
// obtenerClima("Medellin");
