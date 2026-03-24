# 🍎 Guía del Profesor: Mi Primera API (Paso a Paso)
Esta carpeta está diseñada para que la explicación sea fluida, desde lo más básico (un texto) hasta algo visual.

---

## 🛤️ El Camino de la Clase (Estrategia)

### 1. El concepto del "Mensajero" (5 min)
Explícales que una API es como un **domicilio (delivery)**:
1. El cliente (nosotros/navegador) hace un pedido.
2. El domiciliario (Fetch) va al restaurante (Servidor).
3. El restaurante entrega el paquete (JSON).
4. El cliente abre el paquete y lo disfruta (DOM).

---

## 🛠️ Los 3 Ejemplos para Probar (Explicados)

### Ejemplo A: El Consejero (JSON modo Texto)
**Objetivo:** Entender qué es un "Objeto" de respuesta.
*   **Qué explicar:** Que el `fetch` nos da un paquete cerrado, y el `.json()` es la herramienta para abrirlo.
*   **Código:** Está en `1-basico-consejo.js`.

### Ejemplo B: El Generador de Perritos (DOM Básico)
**Objetivo:** Pasar de la consola a la pantalla.
*   **Qué explicar:** Cómo tomar una URL de imagen de la API y ponerla en el `src` de un `<img>`.
*   **Código:** Está en `2-perritos.html`.

### Ejemplo C: La Poké-Búsqueda (Interacción)
**Objetivo:** Usar lo que el usuario escribe.
*   **Qué explicar:** Que la URL de la API puede cambiar dinámicamente según lo que escribamos en un input.
*   **Código:** Está en `3-pokemon.html`.

---

## 📝 Tips para que ellos entiendan:
1.  **"¿Por qué `await`?"**: Diles que es como esperar el bus. Si el código sigue sin el bus, llegas tarde. El `await` hace que el código se siente a esperar a que lleguen los datos.
2.  **"¿Qué es JSON?"**: Diles que es el "lenguaje universal". No importa si el servidor usa Python o Java, todos enviamos JSON porque es ligero y fácil de leer.
3.  **La Consola es su amiga**: Recuérdales que antes de intentar pintar nada en HTML, siempre deben hacer `console.log(data)` para ver qué nombres tienen las propiedades dentro del objeto.
