# 🎯 Ejercicios de Clase: JavaScript Asíncrono
Refuerza lo aprendido con estos retos prácticos.

---

### 🟢 Reto 1: El Simulador de Cajero
Crea una función llamada `retirarDinero(cantidad)` que retorne una Promesa.
*   Si la cantidad es **menor o igual a 500**, la promesa se resuelve después de 2 segundos con el mensaje: "✅ Retiro exitoso de $X".
*   Si la cantidad es **mayor a 500**, la promesa se rechaza inmediatamente con el mensaje: "❌ Fondos insuficientes".
*   **Extra:** Usa `async/await` para consumir la función y mostrar el resultado en un `alert`.

---

### 🟡 Reto 2: Perfil de Usuario con GitHub
Usa la API de GitHub (`https://api.github.com/users/TU_USUARIO`) para mostrar tu propia información en una tarjeta sencilla.
*   **Requerimientos:** Debe mostrar tu foto de perfil (`avatar_url`), tu nombre y tu cantidad de repositorios públicos.
*   **Estilo:** Intenta que se vea profesional usando lo que sabes de CSS.

---

### 🔴 Reto 3: El Buscador de Pokémon (PokeAPI)
Crea una mini-pokedex.
1.  El usuario escribe el nombre de un Pokémon en un input.
2.  Al hacer click, haces un `fetch` a `https://pokeapi.co/api/v2/pokemon/nombre-del-pokemon`.
3.  Muestra la imagen frontal (`sprites.front_default`) y sus tipos.
4.  **Manejo de Errores:** Si el pokémon no existe, muestra un mensaje amigable: "Ese Pokémon sigue oculto en la hierba alta".

---

### ✨ Reto Pro (Para los Cracks):
Modifica el ejemplo de Rick & Morty de la clase para que:
1.  Al hacer click en una tarjeta de personaje, aparezca un **Modal** (una ventana flotante) con más detalles (como en qué episodios aparece).
2.  Añade un botón de "Cargar más" que traiga la siguiente página de resultados (investiga el campo `info.next` de la API).
