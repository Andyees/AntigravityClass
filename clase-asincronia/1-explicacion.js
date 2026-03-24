/**
 * 📝 CLASE: EXPLICACIÓN DE ASINCRONÍA Y PROMESAS
 * Aquí veremos la evolución: de Callbacks a Async/Await
 */

// 1️⃣ EL PROBLEMA: Código Síncrono (Bloqueante)
console.log("--- 1. INICIO SÍNCRONO ---");
console.log("Paso 1: Pidiendo pizza...");
// Imaginemos que esto tarda 3 segundos...
console.log("Paso 2: Pizza entregada (esperamos 3 seg aquí en la vida real)");
console.log("Paso 3: Comiendo pizza");
console.log("-------------------------\n");


// 2️⃣ SOLUCIÓN ANTIGUA: Callbacks (setTimeout)
console.log("--- 2. CALLBACKS (ASÍNCRONO) ---");
console.log("Paso 1: Pidiendo pizza...");
setTimeout(() => {
    console.log("Paso 2 (Callback): ¡La pizza llegó después de 2 segundos!");
}, 2000);
console.log("Paso 3: Yo sigo haciendo otras cosas sin esperar...");
console.log("-------------------------\n");


// 3️⃣ LA PROMESA: Un objeto que representa el futuro
const pedirPizzaPrivada = () => {
    return new Promise((resolve, reject) => {
        const hayIngredientes = true;
        console.log("Cocinando pizza...");

        setTimeout(() => {
            if (hayIngredientes) {
                resolve("🍕 Pizza Calentita");
            } else {
                reject("❌ No había queso");
            }
        }, 3000);
    });
};

// Consumiendo la promesa con .then()
/*
pedirPizzaPrivada()
    .then(piz => console.log("Resultado:", piz))
    .catch(err => console.error("Error:", err))
    .finally(() => console.log("Proceso terminado"));
*/


// 4️⃣ ASYNC / AWAIT: La forma moderna y elegante
// Es como leer un libro, paso a paso, pero sin bloquear el mundo.
const realizarPedido = async () => {
    try {
        console.log("--- 4. ASYNC/AWAIT ---");
        const resultado = await pedirPizzaPrivada(); // "Espera aquí a que llegue la pizza"
        console.log("¡Genial! recibí mi:", resultado);
    } catch (error) {
        console.log("Tuve un problema:", error);
    }
};

// realizarPedido();
