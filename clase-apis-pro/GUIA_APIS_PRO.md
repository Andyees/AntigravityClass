# 🚀 Clase 3: Dominando APIs de Nivel Pro
## "Más allá del simple GET: Enviando datos y autenticación"

---

### **Diapositiva 1: ¿Qué nos falta aprender? 🧩**
*   **Ayer:** Pedimos datos (`GET`).
*   **Hoy:** Vamos a enviar datos (`POST`), actualizar información (`PUT/PATCH`), borrar datos (`DELETE`) y aprender a usar **API Keys** para comunicarnos con servicios privados.

---

### **Diapositiva 2: El Objeto de Configuración de Fetch 🛠️**
`fetch(url)` por defecto hace un GET. Pero si queremos hacer algo más, necesitamos el segundo parámetro:
```javascript
fetch(url, {
    method: 'POST', // El verbo HTTP
    headers: {
        'Content-Type': 'application/json', // Decimos que enviamos JSON
        'Authorization': 'Bearer MI_TOKEN_SECRETO' // Para entrar a zonas privadas
    },
    body: JSON.stringify({ nombre: "Antigravity", edad: 25 }) // Los datos convertidos a texto
});
```

---

### **Diapositiva 3: Los Verbos HTTP (CRUD) ⚡**
*   **C**reate (**POST**): Crear algo nuevo (ej: registrar un usuario).
*   **R**ead (**GET**): Leer información (lo que ya vimos).
*   **U**pdate (**PUT/PATCH**): Actualizar algo que ya existe (ej: editar tu perfil).
*   **D**elete (**DELETE**): Borrar información (ej: eliminar un post).

---

### **Diapositiva 4: API Keys y Query Params 🔑**
Muchas APIs no son 100% abiertas (como la de Rick & Morty). Necesitan saber QUIÉN eres.
*   **Query Params:** `?apiKey=12345&q=london` (Van en la URL).
*   **Headers:** `Authorization: Key 12345` (Van ocultos en los metadatos).
*   *Explicación:* Es como llevar tu cédula para poder entrar al club.

---

### **Diapositiva 5: Promise.all() - El Superpoder de la Velocidad 🚀**
Imagina que quieres mostrar el clima de 5 ciudades.
*   **Opción A:** Esperar que cargue una, luego la otra... (Muy lento).
*   **Opción B: Promise.all()**: Lanza las 5 peticiones al mismo tiempo y espera que todas vuelvan juntas.
```javascript
const [perfil, tareas, mensajes] = await Promise.all([
    fetch('/perfil'),
    fetch('/tareas'),
    fetch('/mensajes')
]);
```

---

### **Diapositiva 6: UI Patterns: Skeleton Screens vs Spinners 🎨**
*   **Spinner:** El circulito dando vueltas (Sirve, pero es aburrido).
*   **Skeleton Screen:** Formas grises que imitan la estructura que va a cargar (Parece más rápido y profesional).
*   *Mantra:* "La percepción de velocidad es más importante que la velocidad real".

---

### **Diapositiva 7: Paginación Infinita (Infinite Scroll) 📜**
¿Cómo hacen Instagram o TikTok para que nunca se acabe el contenido?
*   Usan el evento de **Scroll** o una herramienta llamada **Intersection Observer**.
*   Cuando el usuario llega al final, JS lanza un nuevo `fetch` pidiendo la "página 2".

---

### **Diapositiva 8: Manejo de Errores como un Pro 🛡️**
`fetch` tiene una trampa: **Solo entra al `catch` si no hay internet.**
Si el servidor responde un Error 404 (No encontrado), `fetch` cree que todo está bien.
*   **La solución:** `if (!response.ok) throw new Error("Ups, algo falló")`.

---

### **Diapositiva 9: APIs Reales para Proyectos Finales 🏆**
1.  **TMDB (Movies):** La mejor para catálogos de cine.
2.  **Unsplash:** Para traer fotos profesionales de stock.
3.  **CoinGecko:** Para datos reales de Criptomonedas.
4.  **Spotify API:** Para música y playlists.

---

### **Diapositiva 10: Reto del día 💻**
Construir un **Dashboard de Criptomonedas** que:
1. Traiga los precios de BTC, ETH y SOL al mismo tiempo.
2. Permita "Agregar a Favoritos" (Simulando un POST).
3. Tenga un botón de "Refrescar" que no recargue la página.
