# 🎮 Ejercicios Extras y Retos para la Clase

## 🔥 Retos Rápidos (5-10 minutos cada uno)

### Reto 1: "Arregla el Botón Roto"
**Nivel**: Principiante  
**Tiempo**: 5 minutos

**Código roto:**
```html
<button class="btn-roto">Click aquí</button>
```

```css
.btn-roto {
  background: red;
  color: red; /* ¡No se ve el texto! */
  padding: 5px; /* Muy pequeño */
  border: 10px solid black; /* Muy grueso */
  font-size: 8px; /* Muy pequeño */
}
```

**Objetivo**: Arreglarlo para que se vea profesional

**Solución:**
```css
.btn-arreglado {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-arreglado:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}
```

---

### Reto 2: "Centra el Div" (El Clásico)
**Nivel**: Principiante-Intermedio  
**Tiempo**: 5 minutos

**HTML:**
```html
<div class="container">
  <div class="box">¡Céntrame!</div>
</div>
```

**CSS inicial:**
```css
.container {
  width: 100%;
  height: 400px;
  background: #f0f0f0;
}

.box {
  width: 200px;
  height: 200px;
  background: #667eea;
  color: white;
}
```

**Soluciones (hay varias):**

**Opción 1: Flexbox (Recomendada)**
```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

**Opción 2: Grid**
```css
.container {
  display: grid;
  place-items: center;
}
```

**Opción 3: Position (Antigua)**
```css
.container {
  position: relative;
}

.box {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

---

### Reto 3: "Crea una Card Hover"
**Nivel**: Intermedio  
**Tiempo**: 10 minutos

**Objetivo**: Crear una tarjeta que al pasar el mouse:
- Se eleve (translateY)
- Cambie la sombra
- El botón cambie de color

**HTML:**
```html
<div class="hover-card">
  <h3>Título</h3>
  <p>Descripción de la tarjeta</p>
  <button class="card-btn">Ver más</button>
</div>
```

**Solución:**
```css
.hover-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  max-width: 300px;
}

.hover-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.2);
}

.card-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.hover-card:hover .card-btn {
  background: #764ba2;
  transform: scale(1.05);
}
```

---

### Reto 4: "Galería Responsive"
**Nivel**: Intermedio-Avanzado  
**Tiempo**: 15 minutos

**Objetivo**: Crear una galería que muestre:
- 4 columnas en desktop
- 2 columnas en tablet
- 1 columna en móvil

**HTML:**
```html
<div class="gallery">
  <div class="gallery-item">1</div>
  <div class="gallery-item">2</div>
  <div class="gallery-item">3</div>
  <div class="gallery-item">4</div>
  <div class="gallery-item">5</div>
  <div class="gallery-item">6</div>
  <div class="gallery-item">7</div>
  <div class="gallery-item">8</div>
</div>
```

**Solución:**
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  padding: 1rem;
}

.gallery-item {
  aspect-ratio: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  font-weight: bold;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.gallery-item:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

/* Tablet */
@media (max-width: 768px) {
  .gallery {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 480px) {
  .gallery {
    grid-template-columns: 1fr;
  }
}
```

---

## 🏆 Retos Avanzados (20-30 minutos)

### Reto 5: "Navbar con Menú Hamburguesa"
**Nivel**: Avanzado  
**Tiempo**: 30 minutos

**Objetivo**: Crear un navbar que en móvil muestre un menú hamburguesa

**HTML:**
```html
<nav class="navbar">
  <div class="logo">MiLogo</div>
  <button class="hamburger">☰</button>
  <ul class="nav-links">
    <li><a href="#home">Inicio</a></li>
    <li><a href="#about">Acerca</a></li>
    <li><a href="#services">Servicios</a></li>
    <li><a href="#contact">Contacto</a></li>
  </ul>
</nav>
```

**CSS:**
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.hamburger {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.nav-links a:hover {
  opacity: 0.8;
}

/* Mobile */
@media (max-width: 768px) {
  .hamburger {
    display: block;
  }
  
  .nav-links {
    position: fixed;
    top: 70px;
    right: -100%;
    flex-direction: column;
    background: #764ba2;
    width: 200px;
    padding: 2rem;
    transition: right 0.3s ease;
  }
  
  .nav-links.active {
    right: 0;
  }
}
```

**JavaScript necesario:**
```javascript
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
```

---

### Reto 6: "Card Flip 3D"
**Nivel**: Avanzado  
**Tiempo**: 25 minutos

**Objetivo**: Crear una tarjeta que gire en 3D al hacer hover

**HTML:**
```html
<div class="flip-card">
  <div class="flip-card-inner">
    <div class="flip-card-front">
      <h2>Frente</h2>
      <p>Pasa el mouse</p>
    </div>
    <div class="flip-card-back">
      <h2>Reverso</h2>
      <p>¡Información oculta!</p>
    </div>
  </div>
</div>
```

**CSS:**
```css
.flip-card {
  width: 300px;
  height: 400px;
  perspective: 1000px;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card:hover .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
  padding: 2rem;
}

.flip-card-front {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.flip-card-back {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  color: white;
  transform: rotateY(180deg);
}
```

---

## 🎯 Ejercicios de "Replica Este Diseño"

### Ejercicio 1: Botón de GitHub
**Replica este botón:**
- Fondo gris oscuro (#24292e)
- Texto blanco
- Borde redondeado (6px)
- Hover: fondo más claro (#2f363d)
- Padding: 8px 16px

### Ejercicio 2: Card de Twitter
**Replica una card de tweet:**
- Avatar circular a la izquierda
- Nombre y @usuario
- Texto del tweet
- Iconos de interacción abajo
- Hover: fondo gris muy claro

### Ejercicio 3: Badge de Notificación
**Replica un badge rojo:**
- Círculo rojo (#ff4444)
- Número blanco dentro
- Posición absoluta en esquina superior derecha
- Tamaño pequeño (20px x 20px)

---

## 🎮 Juegos CSS

### Juego 1: "CSS Diner"
**Concepto**: Selectores CSS  
**Cómo jugarlo en clase**:
1. Dibuja elementos HTML en la pizarra
2. Pide que escriban el selector correcto
3. Ejemplo: "Selecciona solo el segundo párrafo"

### Juego 2: "Flexbox Froggy"
**Concepto**: Flexbox  
**Cómo jugarlo en clase**:
1. Dibuja contenedores y elementos
2. Pide que usen justify-content y align-items
3. Objetivo: alinear elementos en posiciones específicas

### Juego 3: "Grid Garden"
**Concepto**: CSS Grid  
**Cómo jugarlo en clase**:
1. Dibuja una cuadrícula
2. Pide que coloquen elementos en celdas específicas
3. Usa grid-column y grid-row

---

## 📊 Sistema de Puntos (Gamificación)

### Puntos por Ejercicio:
- ✅ Reto Rápido: 10 puntos
- ✅ Reto Intermedio: 25 puntos
- ✅ Reto Avanzado: 50 puntos
- ✅ Bonus por creatividad: +10 puntos
- ✅ Bonus por ayudar a compañeros: +5 puntos

### Niveles:
- 🥉 Bronce: 0-50 puntos
- 🥈 Plata: 51-100 puntos
- 🥇 Oro: 101-200 puntos
- 💎 Diamante: 201+ puntos

---

## 🎨 Reto Final de la Clase

### "Crea tu Portafolio Personal"

**Requisitos mínimos:**
1. Header con tu nombre y foto
2. Sección "Sobre mí"
3. Galería de proyectos (Grid)
4. Formulario de contacto
5. Footer con redes sociales
6. Responsive (móvil y desktop)
7. Al menos 3 efectos hover
8. Paleta de colores coherente

**Tiempo**: 60-90 minutos

**Bonus:**
- Animaciones al scroll
- Modo oscuro
- Menú hamburguesa en móvil
- Transiciones suaves

---

## 💡 Tips para Evaluar

### Criterios de Evaluación:
1. **Funcionalidad** (30%): ¿Funciona todo?
2. **Diseño** (30%): ¿Se ve bien?
3. **Código** (20%): ¿Está limpio y organizado?
4. **Responsive** (10%): ¿Se adapta a móvil?
5. **Creatividad** (10%): ¿Tiene algo único?

---

## 🚀 Recursos Adicionales

### Para Practicar:
- **CodePen**: codepen.io
- **JSFiddle**: jsfiddle.net
- **CSS Tricks**: css-tricks.com

### Juegos CSS:
- **Flexbox Froggy**: flexboxfroggy.com
- **Grid Garden**: cssgridgarden.com
- **CSS Diner**: flukeout.github.io

### Inspiración:
- **Dribbble**: dribbble.com
- **Awwwards**: awwwards.com
- **CodePen**: codepen.io/trending

---

**¡Diviértete enseñando CSS! 🎨🚀**
