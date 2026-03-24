# 🎨 Reto Final: El Mural de Mensajes
**Tiempo sugerido:** 30 min.

**Instrucciones:**
Usa todo lo aprendido hoy para crear una pequeña aplicación donde:
1.  Haya un `input` y un `button`.
2.  Cuando el usuario escriba su nombre y le dé al botón, se haga un **POST** a `https://jsonplaceholder.typicode.com/posts`.
3.  Si el servidor responde "OK", agrega un nuevo párrafo al HTML con el nombre de la persona agradeciéndole.
4.  **Extra:** Agrega un botón de "Limpiar Pantalla" que use `.remove()` para borrar todos los mensajes del DOM.

---

### 💡 Ejemplo de cómo se vería el flujo:
*   User escribe: "Hola soy Juan".
*   Click en botón "Enviar".
*   *Magia de Fetch POST ocurre...*
*   Aparece en pantalla: "¡Gracias Juan! Tu mensaje ha sido enviado al servidor."
