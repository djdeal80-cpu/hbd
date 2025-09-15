document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animations and interactions
    initBackgroundAnimations();
    initEnvelopeInteractions();
    initParticleSystem();
    
    // Background animations
    function initBackgroundAnimations() {
        createFloatingHearts();
        createSparkles();
        createConfetti();
    }

    // Create continuous floating hearts
    function createFloatingHearts() {
        const heartsContainer = document.querySelector('.floating-hearts');
        const heartEmojis = ['💖', '💕', '💗', '💝', '💘', '❤️', '🧡', '💛', '💚', '💙', '💜'];
        
        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 10 + 15 + 'px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.opacity = '1';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1';
            
            const duration = Math.random() * 4 + 6;
            heart.style.animation = `floatUp ${duration}s linear forwards`;
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, duration * 1000);
        }
        
        setInterval(createFloatingHeart, 3000);
        
        // Create initial hearts
        for (let i = 0; i < 3; i++) {
            setTimeout(createFloatingHeart, i * 1000);
        }
    }

    // Create sparkles
    function createSparkles() {
        const sparklesContainer = document.querySelector('.sparkles');
        
        function createRandomSparkle() {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = Math.random() * 6 + 14 + 'px';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.opacity = '0';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.animation = 'sparkle 3s ease-in-out forwards';
            
            sparklesContainer.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 3000);
        }
        
        setInterval(createRandomSparkle, 4000);
    }

    // Create confetti
    function createConfetti() {
        const confettiContainer = document.querySelector('.confetti');
        
        function createRandomConfetti() {
            const confetti = document.createElement('div');
            const confettiEmojis = ['🎉', '🎊', '🎈', '🎂', '🎁'];
            confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
            confetti.style.position = 'absolute';
            confetti.style.fontSize = Math.random() * 6 + 16 + 'px';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.opacity = '1';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = 'confettiFall 5s linear forwards';
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
        
        setInterval(createRandomConfetti, 6000);
    }

    // Improved envelope interactions
    function initEnvelopeInteractions() {
        const envelopeContainers = document.querySelectorAll('.envelope-container');
        
        console.log(`Found ${envelopeContainers.length} envelope containers`);
        
        envelopeContainers.forEach((container, index) => {
            const envelope = container.querySelector('.envelope');
            const card = container.querySelector('.greeting-card');
            const closeBtn = container.querySelector('.card-close');
            
            console.log(`Setting up envelope ${index + 1}`);
            
            let isOpen = false;
            
            // Add click event to entire container for better click detection
            container.addEventListener('click', function(e) {
                // Only process if clicking envelope area, not card
                if (!isOpen && !e.target.closest('.greeting-card')) {
                    console.log(`Opening envelope ${index + 1}`);
                    openEnvelope(container, card);
                    isOpen = true;
                    e.stopPropagation();
                }
            });
            
            // Close button click
            if (closeBtn) {
                closeBtn.addEventListener('click', function(e) {
                    console.log(`Closing envelope ${index + 1}`);
                    e.stopPropagation();
                    if (isOpen) {
                        closeEnvelope(container, card);
                        isOpen = false;
                    }
                });
            }
            
            // Click outside to close
            document.addEventListener('click', function(e) {
                if (isOpen && !container.contains(e.target)) {
                    console.log(`Closing envelope ${index + 1} (outside click)`);
                    closeEnvelope(container, card);
                    isOpen = false;
                }
            });
            
            // Hover effects
            container.addEventListener('mouseenter', function() {
                if (!isOpen) {
                    this.style.transform = 'translateY(-10px) scale(1.05)';
                    this.style.transition = 'transform 0.3s ease';
                    createHoverSparkles(this);
                }
            });
            
            container.addEventListener('mouseleave', function() {
                if (!isOpen) {
                    this.style.transform = 'translateY(0) scale(1)';
                }
            });
        });
    }

    // Open envelope animation
    function openEnvelope(container, card) {
        container.classList.add('opening');
        
        // Create particle burst
        createParticleBurst(container);
        
        // Show card after envelope opens
        setTimeout(() => {
            if (card) {
                card.classList.remove('hidden');
                card.classList.add('show');
                setTimeout(() => {
                    card.classList.add('visible');
                    createCelebrationBurst(container);
                }, 50);
            }
        }, 300);
        
        // Add floating animation to envelope
        container.style.transform = 'translateY(-20px) scale(1.1)';
        container.style.zIndex = '10';
        container.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }

    // Close envelope animation
    function closeEnvelope(container, card) {
        if (card) {
            card.classList.remove('visible');
            
            setTimeout(() => {
                card.classList.remove('show');
                card.classList.add('hidden');
                container.classList.remove('opening');
                container.style.transform = 'translateY(0) scale(1)';
                container.style.zIndex = '2';
            }, 300);
        }
    }

    // Particle system
    function initParticleSystem() {
        // Initialize particle effects
    }

    // Create particle burst when envelope opens
    function createParticleBurst(container) {
        const burst = document.createElement('div');
        burst.className = 'particle-burst';
        burst.style.position = 'absolute';
        burst.style.top = '50%';
        burst.style.left = '50%';
        burst.style.transform = 'translate(-50%, -50%)';
        burst.style.pointerEvents = 'none';
        burst.style.zIndex = '100';
        
        container.appendChild(burst);
        
        // Create particles
        const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ffb3d1', '#8e44ad'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.position = 'absolute';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.borderRadius = '50%';
            
            const angle = (i * 30) * Math.PI / 180;
            const distance = Math.random() * 50 + 30;
            
            particle.style.left = '50%';
            particle.style.top = '50%';
            particle.style.transform = `translate(-50%, -50%) translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
            particle.style.animation = 'particleBurst 1s ease-out forwards';
            
            burst.appendChild(particle);
        }
        
        // Remove burst after animation
        setTimeout(() => {
            if (burst.parentNode) {
                burst.parentNode.removeChild(burst);
            }
        }, 1000);
    }

    // Create celebration burst
    function createCelebrationBurst(container) {
        const celebrationEmojis = ['💖', '✨', '🌟', '💕', '💗', '🎉'];
        
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const celebration = document.createElement('div');
                celebration.textContent = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
                celebration.style.position = 'absolute';
                celebration.style.fontSize = '20px';
                celebration.style.left = Math.random() * 100 + '%';
                celebration.style.top = Math.random() * 50 + '%';
                celebration.style.pointerEvents = 'none';
                celebration.style.zIndex = '50';
                celebration.style.animation = 'celebrationFloat 2s ease-out forwards';
                
                container.appendChild(celebration);
                
                setTimeout(() => {
                    if (celebration.parentNode) {
                        celebration.parentNode.removeChild(celebration);
                    }
                }, 2000);
            }, i * 200);
        }
    }

    // Create hover sparkles
    function createHoverSparkles(container) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.textContent = '✨';
                sparkle.style.position = 'absolute';
                sparkle.style.fontSize = '14px';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.opacity = '0';
                sparkle.style.zIndex = '5';
                sparkle.style.animation = 'hoverSparkle 1s ease-out forwards';
                
                container.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 1000);
            }, i * 100);
        }
    }

    // Add parallax effect to background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const backgroundElements = document.querySelector('.background-animations');
        
        if (backgroundElements) {
            const speed = 0.3;
            backgroundElements.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });

    // Add dynamic CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes celebrationFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(0.5) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(1.5) rotate(360deg);
            }
        }
        
        @keyframes hoverSparkle {
            0% {
                opacity: 0;
                transform: scale(0.3) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0.3) rotate(360deg);
            }
        }
        
        .envelope-container:hover .envelope-seal {
            transform: translateX(-50%) scale(1.1);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
        }
        
        .greeting-card.visible {
            box-shadow: 0 15px 50px rgba(0, 0, 0, 0.3);
        }
        
        .greeting-card.visible::before {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: linear-gradient(45deg, #ff6b9d, #c44569, #f8b500, #23a6d5);
            border-radius: inherit;
            z-index: -1;
            animation: borderGlow 3s ease-in-out infinite;
        }
        
        @keyframes borderGlow {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        
        .envelope-container {
            cursor: pointer;
            user-select: none;
        }
        
        .envelope {
            pointer-events: auto;
        }
        
        .greeting-card {
            pointer-events: auto;
        }
    `;
    document.head.appendChild(style);

    // Special birthday surprise if it's September 30th
    const today = new Date();
    const birthday = new Date(today.getFullYear(), 8, 30); // September 30th
    
    if (today.getMonth() === 8 && today.getDate() === 30) {
        // It's her birthday! Create special effects
        setTimeout(() => {
            createBirthdaySuprise();
        }, 3000);
    }

    function createBirthdaySuprise() {
        // Create a shower of hearts and sparkles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createFloatingHeartSpecial();
                if (i % 3 === 0) {
                    createSparkleSpecial();
                }
            }, i * 200);
        }
        
        // Show special birthday message
        showBirthdayMessage();
    }

    function createFloatingHeartSpecial() {
        const heart = document.createElement('div');
        const heartEmojis = ['💖', '💕', '💗', '💝', '💘'];
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 15 + 20 + 'px';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.opacity = '1';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = 'floatUp 6s linear forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 6000);
    }

    function createSparkleSpecial() {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.fontSize = Math.random() * 10 + 16 + 'px';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.opacity = '0';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkle 2s ease-in-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }

    function showBirthdayMessage() {
        const message = document.createElement('div');
        message.innerHTML = `
            <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                        background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(15px);
                        padding: 30px; border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                        text-align: center; z-index: 10000; border: 3px solid #ff6b9d;
                        animation: messageAppear 1s ease-out forwards;">
                <h2 style="color: #c44569; margin-bottom: 15px; font-size: 24px;">🎉 IT'S YOUR SPECIAL DAY! 🎉</h2>
                <p style="color: #333; font-size: 16px; margin-bottom: 20px;">Happy Birthday, my love! ✨</p>
                <button onclick="this.parentElement.parentElement.remove()" 
                        style="background: linear-gradient(45deg, #ff6b9d, #c44569); color: white; 
                               border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;
                               font-size: 14px; font-weight: bold;">
                    Continue to Your Messages 💕
                </button>
            </div>
        `;
        
        document.body.appendChild(message);
        
        // Auto remove after 10 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 10000);
    }

    // Performance optimization
    let ticking = false;
    function updateAnimations() {
        ticking = false;
    }

    function requestAnimationUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }

    // Resize handler
    window.addEventListener('resize', requestAnimationUpdate);

    // Add extra dynamic CSS for message appearance
    const messageStyle = document.createElement('style');
    messageStyle.textContent = `
        @keyframes messageAppear {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
    `;
    document.head.appendChild(messageStyle);

    console.log('🎉 Birthday love letter website loaded successfully! 💕');
});