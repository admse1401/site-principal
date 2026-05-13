// JavaScript moderno para o site da Aliança Tur

document.addEventListener('DOMContentLoaded', function() {
    // Elementos globais
    const cursor = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const header = document.querySelector('.header');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');
    const statsSection = document.querySelector('.stats');
    const fleetTabBtns = document.querySelectorAll('.fleet-tab-btn');
    const galleryModal = document.querySelector('.gallery-modal');
    const backToTopBtn = document.querySelector('.back-to-top');
    const quoteForm = document.getElementById('quote-form');
    const heroVideo = document.querySelector('.hero-video');
    const flagContainer = document.getElementById('atuacao');

    // Dados dos endereços por estado
    const addressData = {
        'BR-SE': {
            title: 'Sergipe',
            address: 'Av. Augusto Franco, 2000',
            district: 'Siqueira Campos',
            city: 'Aracaju - SE',
            phone: '(79) 3217-8404',
            email: 'contato@aliancatur.com.br'
        },
        'BR-PA': {
            title: 'Pará',
            address: 'Av. dos Trabalhadores, S/N',
            district: 'Vila dos Cabanos',
            city: 'Barcarena - PA',
            phone: '(91) 3754-1956',
            email: 'para@aliancatur.com.br'
        },
        'BR-PI': {
            title: 'Piauí',
            address: 'Rua São Pedro, 1800',
            district: 'Centro',
            city: 'Teresina - PI',
            phone: '(86) 3221-1234',
            email: 'piaui@aliancatur.com.br'
        },
        'BR-GO': {
            title: 'Goiás',
            address: 'Av. Anhanguera, 5674',
            district: 'Setor Central',
            city: 'Goiânia - GO',
            phone: '(62) 3271-5678',
            email: 'goias@aliancatur.com.br'
        },
        'BR-MA': {
            title: 'Maranhão',
            address: 'Av. dos Holandeses, 1000',
            district: 'Ponta d\'Areia',
            city: 'São Luís - MA',
            phone: '(98) 3221-9012',
            email: 'maranhao@aliancatur.com.br'
        }
    };

    // Inicialização do SVG e interatividade do mapa
    const svgObject = document.querySelector('#svg-brasil');
    const addressCard = document.querySelector('.address-hover-card');
    const container = document.querySelector('.svg-brasil-container');

    if (svgObject && addressCard && container) {
        svgObject.addEventListener('load', function() {
            const svgDoc = svgObject.contentDocument;
            if (!svgDoc) {
                console.error('SVG não carregado corretamente');
                return;
            }

            // Adicionar estilos ao SVG
            const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
            style.textContent = `
                .land {
                    fill: #CCCCCC;
                    stroke: white;
                    stroke-width: 0.5;
                    transition: fill 0.3s ease;
                    cursor: pointer;
                }
                #BR-SE, #BR-PA, #BR-PI, #BR-GO, #BR-MA {
                    fill: #003366;
                }
                .land:hover {
                    fill: #e74c3c;
                }
            `;

            const defs = svgDoc.querySelector('defs');
            if (defs) {
                defs.appendChild(style);
            } else {
                const newDefs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
                newDefs.appendChild(style);
                svgDoc.insertBefore(newDefs, svgDoc.firstChild);
            }

            // Adicionar interatividade aos estados
            const states = svgDoc.querySelectorAll('.land');
            states.forEach(state => {
                state.addEventListener('mouseover', function(e) {
                    const stateId = this.id;
                    const stateData = addressData[stateId];

                    if (stateData) {
                        addressCard.innerHTML = `
                            <h4>${stateData.title}</h4>
                            <div class="address-content">
                                <p><i class="fas fa-map-marker-alt"></i> ${stateData.address}</p>
                                <p>${stateData.district}</p>
                                <p>${stateData.city}</p>
                                <p><i class="fas fa-phone"></i> ${stateData.phone}</p>
                                <p><i class="fas fa-envelope"></i> ${stateData.email}</p>
                            </div>
                        `;
                    } else {
                        addressCard.innerHTML = `<h4>${state.getAttribute('title') || stateId}</h4>`;
                    }

                    const rect = container.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    addressCard.style.display = 'block';
                    addressCard.style.left = (x + 20) + 'px';
                    addressCard.style.top = (y - 20) + 'px';
                });

                state.addEventListener('mousemove', function(e) {
                    if (addressCard.style.display === 'block') {
                        const rect = container.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        
                        addressCard.style.left = (x + 20) + 'px';
                        addressCard.style.top = (y - 20) + 'px';
                    }
                });

                state.addEventListener('mouseout', function() {
                    addressCard.style.display = 'none';
                });
            });

            // Marcar SVG como carregado
            svgObject.setAttribute('data-loaded', 'true');
            console.log('Mapa SVG inicializado com sucesso');
        });
    } else {
        console.error('Elementos necessários não encontrados');
    }

    // Inicialização do AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Preloader
    setTimeout(function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.classList.add('fade-out');
        }
    }, 1500);

    // Cursor personalizado
    if (cursor && cursorOutline) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            cursorOutline.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });
    }

    // Header Scroll Effect
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Menu Mobile Toggle
    if (mobileMenuToggle && hamburger && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            hamburger.classList.toggle('open');
            mainNav.classList.toggle('active');
        });
    }

    // Contador de estatísticas
    function startCounter() {
        document.querySelectorAll('.stat-number').forEach(stat => {
            if (!stat.hasAttribute('data-counted')) {
                const target = parseInt(stat.getAttribute('data-count'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const counter = setInterval(() => {
                    current += increment;
                    stat.textContent = Math.floor(current);
                    
                    if (current >= target) {
                        stat.textContent = target;
                        stat.setAttribute('data-counted', 'true');
                        clearInterval(counter);
                    }
                }, 16);
            }
        });
    }

    // Observer para iniciar o contador quando visível
    if (statsSection) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // Swiper para depoimentos
    const swiperContainer = document.querySelector('.swiper-container');
    if (swiperContainer && typeof Swiper !== 'undefined') {
        new Swiper(swiperContainer, {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            }
        });
    }

    // Fleet Tabs
    if (fleetTabBtns) {
        fleetTabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const target = this.getAttribute('data-target');
                if (!target) return;
                
                const targetPane = document.getElementById(target);
                if (!targetPane) return;

                fleetTabBtns.forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.fleet-tab-pane').forEach(p => p.classList.remove('active'));
                
                this.classList.add('active');
                targetPane.classList.add('active');
            });
        });
    }

    // Galeria de imagens
    if (galleryModal) {
        let currentImageIndex = 0;
        let galleryImages = [];

        function openGallery(index) {
            const galleryImage = galleryModal.querySelector('.gallery-image');
            const galleryCaption = galleryModal.querySelector('.gallery-caption');
            
            if (galleryImage && galleryCaption && galleryImages[index]) {
                galleryImage.src = galleryImages[index].src;
                galleryCaption.textContent = galleryImages[index].caption;
                galleryModal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        }

        document.querySelectorAll('.fleet-item-view').forEach((view, index) => {
            view.addEventListener('click', function(e) {
                e.preventDefault();
                
                galleryImages = Array.from(document.querySelectorAll('.fleet-item-image img')).map(img => ({
                    src: img.src,
                    caption: img.closest('.fleet-item')?.querySelector('h4')?.textContent || ''
                }));
                
                currentImageIndex = index;
                openGallery(currentImageIndex);
            });
        });
        
        const closeBtn = galleryModal.querySelector('.gallery-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                galleryModal.classList.remove('open');
                document.body.style.overflow = '';
            });
        }
        
        const prevBtn = galleryModal.querySelector('.gallery-prev');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
                openGallery(currentImageIndex);
            });
        }
        
        const nextBtn = galleryModal.querySelector('.gallery-next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
                openGallery(currentImageIndex);
            });
        }
    }

    // Botão Voltar ao Topo
    if (backToTopBtn) {
        let isScrolling = false;

        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                window.requestAnimationFrame(() => {
                    backToTopBtn.classList.toggle('active', window.scrollY > 300);
                    isScrolling = false;
                });
                isScrolling = true;
            }
        });
        
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Validação do formulário de cotação
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valid = true;
            quoteForm.querySelectorAll('[required]').forEach(field => {
                const isEmpty = !field.value.trim();
                field.classList.toggle('error', isEmpty);
                if (isEmpty) valid = false;
            });
            
            if (valid) {
                quoteForm.classList.add('success');
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Sua solicitação foi enviada com sucesso! Entraremos em contato em breve.';
                quoteForm.appendChild(successMessage);
                
                setTimeout(() => {
                    quoteForm.reset();
                    quoteForm.classList.remove('success');
                    successMessage.remove();
                }, 3000);
            }
        });

        // Remove mensagens de erro quando o usuário começa a digitar
        quoteForm.querySelectorAll('[required]').forEach(field => {
            field.addEventListener('input', function() {
                this.classList.remove('error');
            });
        });
    }

    // Smooth Scrolling para links de âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            const headerHeight = header?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Fechar menu mobile se estiver aberto
            if (mainNav?.classList.contains('active')) {
                hamburger?.classList.remove('open');
                mainNav.classList.remove('active');
            }
        });
    });

    // Efeito Parallax para o Hero
    if (heroVideo) {
        let ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollPosition = window.pageYOffset;
                    heroVideo.style.transform = `translateY(${scrollPosition * 0.3}px) translateX(-50%)`;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // Interação das bandeiras e abas na seção #atuacao
    if (flagContainer) {
        const flagEls = flagContainer.querySelectorAll('.state-flag');
        const tabEls = flagContainer.querySelectorAll('.state-tab');
        
        flagEls.forEach(flag => {
            flag.addEventListener('click', function() {
                const state = this.getAttribute('data-state');
                if (!state) return;

                flagEls.forEach(f => f.classList.remove('active'));
                this.classList.add('active');

                tabEls.forEach(tab => {
                    tab.classList.toggle('active', tab.getAttribute('data-state') === state);
                });
            });
        });
    }

    // Efeitos do cursor personalizado
    if (cursor && cursorOutline) {
        // Cursor efeitos de escala
        document.addEventListener('mousedown', function() {
            cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.7)';
        });

        document.addEventListener('mouseup', function() {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    }

    // Navegação ativa
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (header) {
        window.addEventListener('scroll', function() {
            // Atualizar link ativo no menu
            let current = '';
            const sections = document.querySelectorAll('section');
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href')?.substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Efeito de digitação para o título do hero
    const heroTitle = document.querySelector('.hero-text h1');
    
    if (heroTitle && !heroTitle.classList.contains('glitch')) {
        const text = heroTitle.textContent || '';
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
                heroTitle.classList.add('typed');
            }
        }, 100);
    }
});