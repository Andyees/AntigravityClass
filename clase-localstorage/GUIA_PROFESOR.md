# 👨‍🏫 Guía del Profesor: Local Storage

Esta guía te ayudará a dar una clase dinámica, práctica y con "momentos wow" sobre cómo persistir datos en el navegador usando LocalStorage.

---

## 🎯 Objetivos de Aprendizaje
Al finalizar la clase, los estudiantes podrán:
1.  **Explicar** qué es LocalStorage y por qué es diferente a las variables normales.
2.  **Utilizar** los 4 métodos básicos: `setItem`, `getItem`, `removeItem`, `clear`.
3.  **Persistir** preferencias de usuario (como temas o nombres).
4.  **Guardar** objetos y arrays complejos usando `JSON.stringify` y `JSON.parse`.

---

## ⏱️ Estructura de la Clase (60 min)

### 1- Introducción y Conceptos (10 min)
*   **Analogía:** Imagina que las variables de JS son "memoria a corto plazo" (se olvidan al pestañear/recargar) y LocalStorage es un "cuaderno de notas" que el navegador tiene guardado en su cajón.
*   **Diferencia clave:** Las variables se borran al recargar, LocalStorage se queda ahí aunque apagues la computadora.
*   **Límite:** 5MB-10MB (suficiente para miles de líneas de texto, pero no para videos).

### 2- Los "4 Fantásticos" (15 min)
Explica los métodos abriendo la consola del navegador (`F12` -> `Application` -> `Local Storage`):
1.  **Guardar:** `localStorage.setItem('curso', 'JavaScript Pro')`
2.  **Leer:** `let mica = localStorage.getItem('curso')`
3.  **Borrar uno:** `localStorage.removeItem('curso')`
4.  **Borrar todo:** `localStorage.clear()`

### 3- Demo 1: El Lado Oscuro (Temas) (10 min)
*   Muestra cómo guardar `'theme': 'dark'`.
*   **Punto clave:** Al recargar la página, lo primero que debe hacer el código es preguntar: *¿Hay algo guardado en el LocalStorage?* Si sí, lo aplicamos inmediatamente.

### 4- Demo 2: El Nombre del Usuario (10 min)
*   Usa un input para guardar el nombre.
*   Muestra cómo el mensaje de bienvenida cambia dinámicamente.

### 5- Demo 3: El Gran Reto (Objetos JSON) (15 min) ⭐ IMPORTANTE
*   **El Problema:** Intenta guardar un array `[1,2,3]` directamente y muestra que en LocalStorage aparece como `"1,2,3"` (un string).
*   **La Solución:** 
    *   Para guardar: `JSON.stringify(array)` (lo convierte en texto plano).
    *   Para leer: `JSON.parse(texto)` (lo convierte de vuelta a objeto JS).
*   **Ejercicio:** Agregar tareas a una lista y que no desaparezcan al recargar.

---

## 💡 Tips de Enseñanza
1.  **Muestra la pestaña "Application":** No dejes que LocalStorage sea algo "invisible". Abre las DevTools y muestra cómo cambian los valores en tiempo real mientras escribes en los inputs.
2.  **El error común:** Recuérdales que TODO en LocalStorage es un **String**. Si guardas el número `5`, saldrá como `"5"`.
3.  **Seguridad:** Menciona que NO deben guardar contraseñas ni datos sensibles aquí, porque cualquier script (o persona con acceso a la PC) puede leerlo.

---

## 🚀 Reto para Estudiantes
Pídeles que modifiquen el código para añadir una "Categoría" a las tareas (ej: Trabajo, Personal) y que esta también se guarde en el objeto JSON.

---

*¡Suerte en tu clase! Recuerda que lo mejor es ver cómo los datos "sobreviven" a las recargas de página.* 🚀
