/**
 * EJEMPLO 1: Lo más básico del mundo
 * Solo queremos ver datos en la consola.
 */

const pedirConsejo = async () => {
    console.log("Pediendo consejo...");

    // 1. Pedimos
    const respuesta = await fetch('https://api.adviceslip.com/advice');
    
    // 2. Traducimos (Abrimos el paquete)
    const datos = await respuesta.json();

    // 3. Usamos (Solo mostramos la parte del consejo)
    console.log("EL CONSEJO ES:", datos.slip.advice);
};

// Ejecutar para probar
pedirConsejo();
