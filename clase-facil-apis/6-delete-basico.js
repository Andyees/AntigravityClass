/**
 * EJEMPLO 6: Borrar Datos (DELETE)
 * Es el verbo más directo: "Quita esto de tu base de datos".
 */

const borrarElemento = async (id) => {
    console.log(`Intentando borrar el post número ${id}...`);

    const opciones = {
        method: 'DELETE' // Solo necesitamos decir que es un DELETE
    };

    // Apuntamos al recurso específico sumando el ID al final de la URL
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, opciones);

    if (res.ok) {
        console.log("✅ EXITOSO: El servidor dice que ya lo borró.");
        console.log("Status Code:", res.status); // Debería ser 200 o 204
    } else {
        console.log("❌ FALLO: No se pudo borrar.");
    }
};

// Prueba borrando el post con ID 5
borrarElemento(5);
