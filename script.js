/** * PINGWI CORE ENGINE v3.0
 * Повна обробка навігації, курсору та ефектів
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. ПЕРЕДЗАВАНТАЖЕННЯ
    setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => document.getElementById('loader').style.display = 'none', 1000);
    }, 2000);

    // 2. УПРАВЛІННЯ КУРСОРОМ
    const cMain = document.getElementById('cursor-main');
    const cAura = document.getElementById('cursor-aura');

    document.addEventListener('mousemove', (e) => {
        cMain.style.left = `${e.clientX}px`;
        cMain.style.top = `${e.clientY}px`;
        
        cAura.animate({
            left: `${e.clientX}px`,
            top: `${e.clientY}px`
        }, { duration: 500, fill: 'forwards' });
    });

    // 3. SPA НАВІГАЦІЯ
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.v-section');

    navItems.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Зміна кнопок
            navItems.forEach(n => n.classList.remove('active'));
            btn.classList.add('active');

            // Зміна секцій
            sections.forEach(s => {
                s.classList.remove('active');
                if(s.id === target) s.classList.add('active');
            });
        });
    });

    // 4. РЕАКЦІЯ КУРСОРУ НА КНОПКИ
    const triggers = document.querySelectorAll('button, input, .img-frame');
    triggers.forEach(t => {
        t.addEventListener('mouseenter', () => {
            cAura.style.width = '80px';
            cAura.style.height = '80px';
            cAura.style.background = 'rgba(255, 0, 85, 0.1)';
        });
        t.addEventListener('mouseleave', () => {
            cAura.style.width = '40px';
            cAura.style.height = '40px';
            cAura.style.background = 'transparent';
        });
    });

    // 5. ЛОГІКА РЕЄСТРАЦІЇ
    const form = document.getElementById('main-reg-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('u-name').value;
        const feedback = document.getElementById('form-feedback');
        
        feedback.innerHTML = `<span style="color: #00ffcc">WELCOME, ${user.toUpperCase()}. ACCESS LEVEL: ELITE</span>`;
        
        setTimeout(() => {
            document.querySelector('[data-target="page2"]').click();
        }, 1500);
    });

    // 6. ПАРАЛАКС ДЛЯ ЗОБРАЖЕНЬ
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 25;
        const y = (window.innerHeight / 2 - e.clientY) / 25;
        document.querySelectorAll('.parallax-img').forEach(img => {
            img.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
});