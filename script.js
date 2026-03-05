// Прелоадер
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.preloader').classList.add('hidden');
    }, 800);
});

// Мобильное меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Активная ссылка в навигации
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Анимация счетчиков
const stats = document.querySelectorAll('.stat-number');
let animated = false;

function animateStats() {
    stats.forEach(stat => {
        const text = stat.innerText;
        if (text.includes('+') || text.includes('%') || text.includes('/')) return;
        
        const target = parseInt(stat.getAttribute('data-target'));
        const current = parseInt(stat.innerText);
        
        if (isNaN(target) || isNaN(current)) return;
        
        const increment = target / 30;
        
        if (current < target) {
            stat.innerText = Math.ceil(current + increment);
            setTimeout(animateStats, 20);
        } else {
            stat.innerText = target + (text.includes('+') ? '+' : text.includes('%') ? '%' : '');
        }
    });
}

window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    const heroPosition = heroSection.getBoundingClientRect();
    
    if (heroPosition.top < window.innerHeight && !animated) {
        animateStats();
        animated = true;
    }
});

// Фильтр портфолио
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Кнопка наверх
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Капча
const captchaQuestion = document.getElementById('captchaQuestion');
let num1 = Math.floor(Math.random() * 10);
let num2 = Math.floor(Math.random() * 10);
if (captchaQuestion) {
    captchaQuestion.textContent = `${num1} + ${num2} = ?`;
}

// Форма
const contactForm = document.getElementById('contactForm');
const formMessage = document.querySelector('.form-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const captchaAnswer = parseInt(contactForm.captcha.value);
        
        if (captchaAnswer !== num1 + num2) {
            formMessage.className = 'form-message error';
            formMessage.textContent = translations[currentLang]?.contact?.form?.error || 'Invalid captcha answer';
            return;
        }
        
        formMessage.className = 'form-message success';
        formMessage.textContent = translations[currentLang]?.contact?.form?.success || 'Message sent successfully!';
        contactForm.reset();
        
        num1 = Math.floor(Math.random() * 10);
        num2 = Math.floor(Math.random() * 10);
        captchaQuestion.textContent = `${num1} + ${num2} = ?`;
        
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== ЯРКАЯ ИНФОРМАЦИОННАЯ ПАУТИНА ==========
function createNetwork() {
    const networkBg = document.querySelector('.network-bg');
    if (!networkBg) return;
    
    // Очищаем фон
    networkBg.innerHTML = '';
    
    // 1. Основная сетка
    const grid = document.createElement('div');
    grid.className = 'network-grid';
    networkBg.appendChild(grid);
    
    // 2. Диагональные линии
    const diagonal = document.createElement('div');
    diagonal.className = 'network-diagonal';
    networkBg.appendChild(diagonal);
    
    // 3. Слой для соединений (20 линий)
    const connectionsLayer = document.createElement('div');
    connectionsLayer.className = 'network-connections';
    
    for (let i = 0; i < 20; i++) {
        const line = document.createElement('div');
        line.className = 'network-line';
        
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const length = 100 + Math.random() * 200;
        const angle = Math.random() * 360;
        
        line.style.left = startX + '%';
        line.style.top = startY + '%';
        line.style.width = length + 'px';
        line.style.transform = `rotate(${angle}deg)`;
        line.style.animationDelay = (Math.random() * 2) + 's';
        
        connectionsLayer.appendChild(line);
    }
    
    networkBg.appendChild(connectionsLayer);
    
    // 4. Слой для узлов (40 узлов)
    const nodesLayer = document.createElement('div');
    nodesLayer.className = 'network-nodes';
    
    for (let i = 0; i < 40; i++) {
        const node = document.createElement('div');
        node.className = 'network-node';
        
        node.style.left = Math.random() * 100 + '%';
        node.style.top = Math.random() * 100 + '%';
        node.style.animationDelay = (Math.random() * 2) + 's';
        
        nodesLayer.appendChild(node);
    }
    
    networkBg.appendChild(nodesLayer);
    
    // 5. Крупные хабы (12 штук)
    for (let i = 0; i < 12; i++) {
        const hub = document.createElement('div');
        hub.className = 'network-hub';
        
        hub.style.left = Math.random() * 100 + '%';
        hub.style.top = Math.random() * 100 + '%';
        hub.style.animationDelay = (Math.random() * 2) + 's';
        
        networkBg.appendChild(hub);
    }
    
    // 6. Сканирующая линия
    const scanLine = document.createElement('div');
    scanLine.className = 'scan-line';
    networkBg.appendChild(scanLine);
    
    // 7. Вспышки (15 штук)
    for (let i = 0; i < 15; i++) {
        const flash = document.createElement('div');
        flash.className = 'network-flash';
        
        flash.style.left = Math.random() * 100 + '%';
        flash.style.top = Math.random() * 100 + '%';
        flash.style.animationDelay = (Math.random() * 3) + 's';
        flash.style.animationDuration = (1 + Math.random() * 2) + 's';
        
        networkBg.appendChild(flash);
    }
}

// Запускаем создание сети при загрузке
document.addEventListener('DOMContentLoaded', createNetwork);

// Обновляем при изменении размера окна
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        createNetwork();
    }, 200);
});

// ========== ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ ==========
const themeToggle = document.getElementById('themeToggle');

// Проверяем сохраненную тему
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

// Обработчик переключения темы
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// ========== ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКА ==========
let currentLang = localStorage.getItem('language') || 'en';

// Функция загрузки переводов
function loadTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let translation = translations[lang];
        
        if (!translation) return;
        
        for (let key of keys) {
            if (translation[key]) {
                translation = translation[key];
            } else {
                translation = null;
                break;
            }
        }
        
        if (translation) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.innerHTML = translation;
            }
        }
    });

    // Обновляем placeholder
    const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    placeholders.forEach(element => {
        const keys = element.getAttribute('data-i18n-placeholder').split('.');
        let translation = translations[lang];
        
        if (!translation) return;
        
        for (let key of keys) {
            if (translation[key]) {
                translation = translation[key];
            } else {
                translation = null;
                break;
            }
        }
        
        if (translation) {
            element.placeholder = translation;
        }
    });

    // Обновляем select options
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        const options = select.querySelectorAll('option[data-i18n]');
        options.forEach(option => {
            const keys = option.getAttribute('data-i18n').split('.');
            let translation = translations[lang];
            
            if (!translation) return;
            
            for (let key of keys) {
                if (translation[key]) {
                    translation = translation[key];
                } else {
                    translation = null;
                    break;
                }
            }
            
            if (translation) {
                option.textContent = translation;
            }
        });
    });

    // Обновляем кнопку языка
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        langBtn.textContent = lang.toUpperCase();
    }

    // Сохраняем язык
    localStorage.setItem('language', lang);
    
    // RTL поддержка для арабского
    if (lang === 'ar') {
        document.body.style.direction = 'rtl';
        document.querySelectorAll('.service-link i').forEach(el => {
            el.style.transform = 'rotate(180deg)';
        });
    } else {
        document.body.style.direction = 'ltr';
        document.querySelectorAll('.service-link i').forEach(el => {
            el.style.transform = 'rotate(0deg)';
        });
    }
}

// Инициализация языка
document.addEventListener('DOMContentLoaded', () => {
    loadTranslations(currentLang);
});

// Обработчики для языковых опций
document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = option.getAttribute('data-lang');
        currentLang = lang;
        loadTranslations(lang);
    });
});

// Закрытие дропдауна при клике вне
document.addEventListener('click', (e) => {
    const langDropdown = document.getElementById('langDropdown');
    const langBtn = document.getElementById('langBtn');
    
    if (langDropdown && langBtn) {
        if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.style.display = 'none';
        } else {
            langDropdown.style.display = 'block';
        }
    }
});