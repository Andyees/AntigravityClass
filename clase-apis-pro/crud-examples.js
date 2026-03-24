/**
 * 🛠️ EJEMPLOS AVANZADOS DE APIs (POST, PUT, DELETE)
 * Usaremos JSONPlaceholder para simular un servidor real.
 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// 1️⃣ POST: Crear un nuevo post
const crearPost = async (titulo, contenido) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/posts`, {
            method: 'POST',
            body: JSON.stringify({
                title: titulo,
                body: contenido,
                userId: 1
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        const data = await respuesta.json();
        console.log("✅ Post Creado (Simulado):", data);
        return data;
    } catch (error) {
        console.error("error al crear:", error);
    }
};


// 2️⃣ PUT: Actualizar un post existente (ID 1)
const actualizarPost = async (id, nuevosDatos) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/posts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(nuevosDatos),
            headers: {
                 'Content-type': 'application/json; charset=UTF-8',
            }
        });
        const data = await respuesta.json();
        console.log("🔄 Post Actualizado:", data);
    } catch (error) {
        console.error("error al actualizar:", error);
    }
};


// 3️⃣ DELETE: Borrar un post
const borrarPost = async (id) => {
    try {
        const respuesta = await fetch(`${BASE_URL}/posts/${id}`, {
            method: 'DELETE'
        });
        
        if (respuesta.ok) {
            console.log(`🗑️ Post ${id} eliminado correctamente`);
        }
    } catch (error) {
        console.error("error al borrar:", error);
    }
};


// 4️⃣ PROMISE.ALL: Pedir múltiples cosas a la vez
const obtenerTodoElDashboard = async () => {
    console.log("🚀 Iniciando carga masiva...");
    try {
        // Lanzamos todas al mismo tiempo
        const [postsRes, usersRes, todosRes] = await Promise.all([
            fetch(`${BASE_URL}/posts?_limit=5`),
            fetch(`${BASE_URL}/users?_limit=3`),
            fetch(`${BASE_URL}/todos?_limit=5`)
        ]);

        // Convertimos todas a JSON (también en paralelo)
        const [posts, users, todos] = await Promise.all([
            postsRes.json(),
            usersRes.json(),
            todosRes.json()
        ]);

        console.log("📊 DASHBOARD CARGADO:");
        console.table(posts);
        console.table(users);
        console.table(todos);

    } catch (error) {
        console.error("Fallo en la carga masiva", error);
    }
};

// PARA PROBAR: Descomenta una línea y ejecuta con Node o en la consola
// crearPost("Mi Gran Viaje", "Hoy aprendí a enviar datos con JS");
// borrarPost(1);
// obtenerTodoElDashboard();
