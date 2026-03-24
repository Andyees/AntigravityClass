// ========================================
// SMOOTH SCROLLING PARA NAVEGACIÓN
// ========================================
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ANIMACIÓN AL HACER SCROLL (Intersection Observer)
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a todas las tarjetas de ejercicios
document.querySelectorAll('.exercise-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ========================================
// HIGHLIGHT DEL NIVEL ACTIVO EN LA NAVEGACIÓN
// ========================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.level-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========================================
// COPIAR CÓDIGO AL HACER CLICK
// ========================================
document.querySelectorAll('.code-section').forEach(codeSection => {
    const copyButton = document.createElement('button');
    copyButton.textContent = '📋 Copiar Código';
    copyButton.className = 'copy-button';
    copyButton.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: #4ecdc4;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        font-size: 0.85rem;
        transition: all 0.3s ease;
    `;
    
    codeSection.style.position = 'relative';
    codeSection.appendChild(copyButton);
    
    copyButton.addEventListener('click', async () => {
        const code = codeSection.querySelector('code').textContent;
        
        try {
            await navigator.clipboard.writeText(code);
            copyButton.textContent = '✅ ¡Copiado!';
            copyButton.style.background = '#2ecc71';
            
            setTimeout(() => {
                copyButton.textContent = '📋 Copiar Código';
                copyButton.style.background = '#4ecdc4';
            }, 2000);
        } catch (err) {
            console.error('Error al copiar:', err);
            copyButton.textContent = '❌ Error';
            setTimeout(() => {
                copyButton.textContent = '📋 Copiar Código';
            }, 2000);
        }
    });
    
    copyButton.addEventListener('mouseenter', () => {
        copyButton.style.transform = 'scale(1.05)';
        copyButton.style.boxShadow = '0 4px 12px rgba(78, 205, 196, 0.3)';
    });
    
    copyButton.addEventListener('mouseleave', () => {
        copyButton.style.transform = 'scale(1)';
        copyButton.style.boxShadow = 'none';
    });
});

// ========================================
// CONTADOR DE EJERCICIOS COMPLETADOS (GAMIFICACIÓN)
// ========================================
let completedExercises = 0;
const totalExercises = document.querySelectorAll('.exercise-card').length;

// Crear barra de progreso
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: white;
    padding: 1rem 1.5rem;
    border-radius: 50px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
`;

progressBar.innerHTML = `
    <span style="font-size: 1.5rem;">🎯</span>
    <span id="progress-text">0/${totalExercises} ejercicios vistos</span>
`;

document.body.appendChild(progressBar);

// Observer para contar ejercicios vistos
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.viewed) {
            entry.target.dataset.viewed = 'true';
            completedExercises++;
            updateProgress();
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.exercise-card').forEach(card => {
    progressObserver.observe(card);
});

function updateProgress() {
    const progressText = document.getElementById('progress-text');
    progressText.textContent = `${completedExercises}/${totalExercises} ejercicios vistos`;
    
    if (completedExercises === totalExercises) {
        progressText.textContent = '🎉 ¡Completado!';
        progressBar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        progressBar.style.color = 'white';
        
        // Confetti effect (simple)
        createConfetti();
    }
}

function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#4ecdc4', '#ff6b6b', '#ff9f43'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}vw;
            opacity: 1;
            pointer-events: none;
            z-index: 9999;
            border-radius: 50%;
        `;
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 3000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// ========================================
// BOTÓN SCROLL TO TOP
// ========================================
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '⬆️';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopButton.style.opacity = '1';
        scrollTopButton.style.pointerEvents = 'auto';
    } else {
        scrollTopButton.style.opacity = '0';
        scrollTopButton.style.pointerEvents = 'none';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseenter', () => {
    scrollTopButton.style.transform = 'scale(1.1)';
});

scrollTopButton.addEventListener('mouseleave', () => {
    scrollTopButton.style.transform = 'scale(1)';
});

// ========================================
// MENSAJE DE BIENVENIDA
// ========================================
console.log(`
%c🎨 CSS desde Cero hasta Pro 🚀
%c¡Bienvenido a la clase interactiva de CSS!
%cEsta página fue creada para enseñar CSS de forma visual y práctica.

📚 Incluye:
• 12 ejercicios prácticos
• 5 niveles de dificultad
• Ejemplos visuales interactivos
• Código copiable
• Sistema de progreso

💡 Tip: Abre las DevTools (F12) para inspeccionar los elementos y ver el CSS en acción.

¡Disfruta aprendiendo! 🎓
`, 
'color: #667eea; font-size: 20px; font-weight: bold;',
'color: #764ba2; font-size: 14px;',
'color: #2c3e50; font-size: 12px; line-height: 1.8;'
);

// ========================================
// EASTER EGG: Konami Code
// ========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            document.body.style.animation = '';
            style.remove();
        }, 10000);
        
        alert('🌈 ¡Easter Egg desbloqueado! Modo arcoíris activado 🎨');
    }
});
