const games = [
    {
        id: 1,
        title: "Xadrez Clássico",
        description: "O jogo de estratégia mais famoso do mundo. Desenvolva sua mente com este clássico atemporal que desafia jogadores há séculos.",
        price: 15.00,
        image: "imgg/xadrez_1.jpg",
        category: "estratégia"
    },
    {
        id: 2,
        title: "Xadrez Profissional",
        description: "Conjunto profissional de xadrez com peças de madeira e tabuleiro de alta qualidade. Perfeito para torneios e jogos sérios.",
        price: 25.00,
        image: "imgg/xadrez_2.jpg",
        category: "estratégia"
    },
    {
        id: 3,
        title: "Catan - O Jogo",
        description: "Construa, negocie e conquiste a ilha de Catan neste emocionante jogo de estratégia e negociação para toda a família.",
        price: 35.00,
        image: "imgg/catan_1.jpg",
        category: "estratégia"
    },
    {
        id: 4,
        title: "Catan Deluxe",
        description: "Versão deluxe do famoso jogo Catan com componentes premium e expansões incluídas para uma experiência ainda mais rica.",
        price: 45.00,
        image: "imgg/catan_2.jpg",
        category: "estratégia"
    },
    {
        id: 5,
        title: "War - Jogo da Estratégia",
        description: "O clássico jogo de conquista mundial. Domine territórios, forme alianças e conquiste o mundo neste épico jogo de estratégia.",
        price: 20.00,
        image: "imgg/war_1.jpg",
        category: "estratégia"
    },
    {
        id: 6,
        title: "War Deluxe",
        description: "Versão premium do War com tabuleiro gigante e peças detalhadas. A experiência definitiva de conquista mundial.",
        price: 30.00,
        image: "imgg/war_2.jpg",
        category: "estratégia"
    },
    {
        id: 7,
        title: "UNO Quatro",
        description: "A evolução do clássico UNO! Conecte quatro cartas da mesma cor em sequência neste divertido jogo de cartas e estratégia.",
        price: 18.00,
        image: "imgg/uno_1.jpg",
        category: "cartas"
    },
    {
        id: 8,
        title: "UNO Spin",
        description: "UNO com uma roda giratória que adiciona ainda mais diversão e imprevisibilidade ao jogo clássico de cartas.",
        price: 22.00,
        image: "imgg/uno_2.jpg",
        category: "cartas"
    },
    {
        id: 9,
        title: "Jenga Clássico",
        description: "O emocionante jogo de habilidade e estratégia. Remova blocos sem derrubar a torre neste clássico que testa seus nervos.",
        price: 16.00,
        image: "imgg/jenga_1.jpg",
        category: "habilidade"
    },
    {
        id: 10,
        title: "Jenga Premium",
        description: "Versão premium do Jenga com blocos de madeira de alta qualidade e acabamento especial para uma experiência superior.",
        price: 24.00,
        image: "imgg/jenga_2.jpg",
        category: "habilidade"
    }
];

class ShoppingCart {
    constructor() {
        this.items = [];
        this.isOpen = false;
        this.init();
    }

    init() {
        this.renderGames();
        this.bindEvents();
        this.updateCartDisplay();
        this.initScrollAnimations();
    }

    renderGames() {
        const gamesGrid = document.getElementById('gamesGrid');
        gamesGrid.innerHTML = '';

        games.forEach(game => {
            const gameCard = this.createGameCard(game);
            gamesGrid.appendChild(gameCard);
        });

        setTimeout(() => {
            const cards = document.querySelectorAll('.game-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('fade-in', 'visible');
                }, index * 100);
            });
        }, 100);
    }

    createGameCard(game) {
        const card = document.createElement('div');
        card.className = 'game-card fade-in';
        card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDMwMCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjUwIiBmaWxsPSIjMmEyYTJhIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMTI1IiBmaWxsPSIjNjY2NjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0Ij5JbWFnZW0gZG8gSm9nbzwvdGV4dD4KPC9zdmc+'">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-description">${game.description}</p>
                <div class="game-footer">
                    <span class="game-price">R$ ${game.price.toFixed(2).replace('.', ',')}</span>
                    <button class="add-to-cart" onclick="cart.addToCart(${game.id})">
                        <i class="fas fa-plus"></i>
                        Adicionar
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    bindEvents() {
        document.getElementById('cartIcon').addEventListener('click', () => {
            this.toggleCart();
        });

        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('cartOverlay').addEventListener('click', () => {
            this.closeCart();
        });

        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.checkout();
        });

        document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(10, 10, 10, 0.98)';
                header.style.backdropFilter = 'blur(15px)';
            } else {
                header.style.background = 'rgba(10, 10, 10, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeCart();
            }
        });
    }

    addToCart(gameId) {
        const game = games.find(g => g.id === gameId);
        if (!game) return;

        const existingItem = this.items.find(item => item.id === gameId);
        if (existingItem) {
            this.showNotification('Este jogo já está no seu carrinho!', 'warning');
            return;
        }

        this.items.push({
            id: game.id,
            title: game.title,
            price: game.price,
            image: game.image
        });

        const button = event.target.closest('.add-to-cart');
        button.classList.add('adding');
        setTimeout(() => {
            button.classList.remove('adding');
        }, 300);

        this.updateCartDisplay();
        this.renderCartItems();
        
        this.showNotification(`${game.title} adicionado ao carrinho!`, 'success');

        if (this.items.length === 1) {
            setTimeout(() => {
                this.openCart();
            }, 500);
        }
    }

    removeFromCart(gameId) {
        const itemIndex = this.items.findIndex(item => item.id === gameId);
        if (itemIndex > -1) {
            const removedItem = this.items[itemIndex];
            this.items.splice(itemIndex, 1);
            this.updateCartDisplay();
            this.renderCartItems();
            this.showNotification(`${removedItem.title} removido do carrinho!`, 'info');
        }
    }

    updateCartDisplay() {
        const cartCount = document.getElementById('cartCount');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartItems = document.getElementById('cartItems');

        cartCount.textContent = this.items.length;
        cartCount.style.display = this.items.length > 0 ? 'flex' : 'none';

        const total = this.items.reduce((sum, item) => sum + item.price, 0);
        cartTotal.textContent = total.toFixed(2).replace('.', ',');

        checkoutBtn.disabled = this.items.length === 0;

        if (this.items.length === 0) {
            cartEmpty.style.display = 'block';
            cartItems.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartItems.style.display = 'block';
        }
    }

    renderCartItems() {
        const cartItems = document.getElementById('cartItems');
        cartItems.innerHTML = '';

        this.items.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjMmEyYTJhIi8+Cjx0ZXh0IHg9IjMwIiB5PSIzMCIgZmlsbD0iIzY2NjY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI4Ij5Kb2dvPC90ZXh0Pgo8L3N2Zz4='">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                </div>
                <button class="remove-item" onclick="cart.removeFromCart(${item.id})" title="Remover item">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    toggleCart() {
        if (this.isOpen) {
            this.closeCart();
        } else {
            this.openCart();
        }
    }

    openCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        this.isOpen = true;
        
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            const closeButton = document.getElementById('closeCart');
            closeButton.focus();
        }, 300);
    }

    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        this.isOpen = false;
        
        document.body.style.overflow = '';
    }

    checkout() {
        if (this.items.length === 0) {
            this.showNotification('Seu carrinho está vazio!', 'warning');
            return;
        }

        const checkoutBtn = document.getElementById('checkoutBtn');
        const originalText = checkoutBtn.innerHTML;
        checkoutBtn.innerHTML = '<div class="loading"></div> Processando...';
        checkoutBtn.disabled = true;

        setTimeout(() => {
            this.items = [];
            this.updateCartDisplay();
            this.renderCartItems();
            
            this.closeCart();
            
            this.showSuccessModal();
            
            checkoutBtn.innerHTML = originalText;
            checkoutBtn.disabled = false;
        }, 2000);
    }

    showSuccessModal() {
        const modal = document.getElementById('successModal');
        const modalOverlay = document.getElementById('modalOverlay');
        
        modal.classList.add('active');
        modalOverlay.classList.add('active');
        
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            this.closeModal();
        }, 5000);
    }

    closeModal() {
        const modal = document.getElementById('successModal');
        const modalOverlay = document.getElementById('modalOverlay');
        
        modal.classList.remove('active');
        modalOverlay.classList.remove('active');
        
        document.body.style.overflow = '';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
            z-index: 3000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            font-weight: 500;
        `;

        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            warning: 'exclamation-triangle',
            error: 'times-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            success: '#00cc66',
            warning: '#ff9900',
            error: '#ff3333',
            info: '#0066ff'
        };
        return colors[type] || '#0066ff';
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.feature-card, .game-card').forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }
}

function closeModal() {
    cart.closeModal();
}

document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
    
    addInteractiveEffects();
});

function addInteractiveEffects() {

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const floatingDice = document.querySelector('.floating-dice');
        
        if (hero && floatingDice) {
            floatingDice.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.7';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });

    const revealElements = document.querySelectorAll('.section-title, .section-subtitle');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.5 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
}

document.addEventListener('keydown', (e) => {

    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    window.konamiIndex = window.konamiIndex || 0;
    
    if (e.keyCode === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {

            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 10000);
            window.konamiIndex = 0;
        }
    } else {
        window.konamiIndex = 0;
    }
});

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

