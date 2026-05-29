document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. MENU MOBILE RESPONSIVO
       ========================================================================== */
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Alternar ícone dinamicamente usando Lucide
        if (navMenu.classList.contains('active')) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons(); // Força o Lucide a renderizar o novo ícone
    });

    // Fechar o menu ao clicar em qualquer item (mobile)
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });


    /* ==========================================================================
       2. EFEITO NAVBAR FLUTUANTE AO ROLAR
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    /* ==========================================================================
       3. ANIMAÇÃO DE ELEMENTOS AO ROLAR A PÁGINA (SCROLL REVEAL)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85; // Dispara a animação um pouco antes de entrar totalmente na tela

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    };

    // Executa uma vez no início e depois a cada scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();


    /* ==========================================================================
       4. CONTADOR NUMÉRICO ANIMADO
       ========================================================================== */
    const statsSection = document.querySelector('.stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStarted = false;

    const startCounting = () => {
        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = target / 50; // Ajusta a velocidade proporcionalmente ao alvo
            
            const updateCount = () => {
                const current = +counter.innerText;
                if (current < target) {
                    counter.innerText = Math.ceil(current + speed);
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Observer para iniciar o contador apenas quando a seção estiver visível
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !animatedStarted) {
            startCounting();
            animatedStarted = true;
        }
    }, { threshold: 0.4 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       5. BOTÃO VOLTAR AO TOPO
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================================================
       6. VALIDAÇÃO SIMPLES DO FORMULÁRIO DE CONTATO
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento tradicional da página

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Limpa classes anteriores
        formFeedback.className = 'form-feedback';

        // Validação simples extra
        if (name.length < 3 || message.length < 10) {
            formFeedback.classList.add('error');
            formFeedback.innerText = 'Por favor, preencha o nome com mais de 3 caracteres e escreva uma mensagem detalhada.';
            return;
        }

        // Simulação de envio com sucesso
        formFeedback.classList.add('success');
        formFeedback.innerText = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';

        // Limpa os campos do formulário
        contactForm.reset();

        // Remove a mensagem de sucesso depois de 5 segundos
        setTimeout(() => {
            formFeedback.innerText = '';
        }, 5000);
    });
});