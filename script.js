/**
 * THEO IA ENGINE v3.0
 * High-Ticket Executive Presentation Logic
 */

const app = {
    currentSlideIdx: 0,
    slides: [],
    isAnimating: false,
    charts: {},

    init() {
        this.slides = document.querySelectorAll('.slide');
        this.initDots();
        this.initBackground();
        this.initCharts();
        this.bindEvents();
        this.revealSlide(0, 'init');
    },

    initDots() {
        const container = document.getElementById('dots-container');
        this.slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            container.appendChild(dot);
        });
    },

    updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === this.currentSlideIdx);
        });
    },

    initBackground() {
        const canvas = document.getElementById('canvas-bg');
        const ctx = canvas.getContext('2d');
        let width, height, particles = [];

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resize);
        resize();

        // Create elegant, slow-moving neural nodes
        for (let i = 0; i < 40; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 1
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
            ctx.lineWidth = 0.5;

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                // Connect nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 200) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(draw);
        };
        draw();
    },

    initCharts() {
        // Slide 3: Economic Leakage Chart (Enhanced BRL)
        const costCtx = document.getElementById('cost-chart').getContext('2d');
        this.charts.cost = new Chart(costCtx, {
            type: 'line',
            data: {
                labels: ['30s', '2min', '5min', '15min', '30min', '1h', '4h', '24h'],
                datasets: [{
                    label: 'Theo Impact (R$)',
                    data: [50, 250, 1500, 4500, 8500, 15000, 45000, 120000],
                    borderColor: '#ef4444',
                    borderWidth: 4,
                    tension: 0.3,
                    pointBackgroundColor: '#ef4444',
                    pointRadius: 6,
                    fill: {
                        target: 'origin',
                        above: 'rgba(239, 68, 68, 0.05)'
                    }
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { 
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => `Perda: R$ ${context.parsed.y.toLocaleString('pt-BR')}`
                        }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { 
                            color: '#ef4444',
                            callback: (val) => {
                                if (val >= 1000000) return `R$ ${(val / 1000000).toFixed(1)}M`;
                                if (val >= 1000) return `R$ ${val / 1000}k`;
                                return `R$ ${val}`;
                            }
                        }
                    },
                    x: { grid: { display: false }, ticks: { color: '#64748b' } }
                }
            }
        });

        // Slide 9: Conversion Chart
        const convCtx = document.getElementById('conversion-chart').getContext('2d');
        this.charts.conv = new Chart(convCtx, {
            type: 'bar',
            data: {
                labels: ['Inbound', 'Cold Outreach', 'Eventos', 'Referral'],
                datasets: [
                    { label: 'Tradicional', data: [12, 5, 8, 20], backgroundColor: 'rgba(148, 163, 184, 0.2)' },
                    { label: 'Theo AI', data: [31, 14, 18, 35], backgroundColor: '#22d3ee' }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { labels: { color: '#94a3b8' } } },
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } },
                    x: { ticks: { color: '#64748b' } }
                }
            }
        });
    },

    revealSlide(index, direction) {
        if (this.isAnimating) return;
        this.isAnimating = true;

        const prevSlide = document.querySelector('.slide.active');
        const nextSlide = this.slides[index];

        const tl = gsap.timeline({
            onComplete: () => {
                this.isAnimating = false;
                this.currentSlideIdx = index;
                this.updateDots();
            }
        });

        // Transition Variations
        if (direction === 'next') {
            tl.to(prevSlide, { duration: 0.8, xPercent: -20, opacity: 0, filter: 'blur(10px)', ease: 'power3.inOut' });
            tl.fromTo(nextSlide, 
                { xPercent: 100, opacity: 0, visibility: 'visible', filter: 'blur(15px)' },
                { duration: 1, xPercent: 0, opacity: 1, filter: 'blur(0px)', ease: 'power4.out' }, '-=0.6'
            );
        } else if (direction === 'prev') {
            tl.to(prevSlide, { duration: 0.8, xPercent: 20, opacity: 0, filter: 'blur(10px)', ease: 'power3.inOut' });
            tl.fromTo(nextSlide, 
                { xPercent: -100, opacity: 0, visibility: 'visible', filter: 'blur(15px)' },
                { duration: 1, xPercent: 0, opacity: 1, filter: 'blur(0px)', ease: 'power4.out' }, '-=0.6'
            );
        } else {
            // Initial reveal
            nextSlide.style.visibility = 'visible';
            tl.to(nextSlide, { duration: 1.5, opacity: 1, ease: 'power2.out' });
        }

        // Internal staggered reveals
        const reveals = nextSlide.querySelectorAll('.reveal-up, .exec-card, h1, h2');
        tl.fromTo(reveals, 
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.4'
        );

        // Reset and trigger chart animations if applicable
        if (index === 2 && this.charts.cost) this.charts.cost.update();
        if (index === 5) this.runTheoCoreAnimation();
        if (index === 9 && this.charts.conv) this.charts.conv.update();

        prevSlide?.classList.remove('active');
        nextSlide.classList.add('active');
    },

    runTheoCoreAnimation() {
        const container = document.getElementById('theo-core-container');
        if (!container) return;
        
        // Clear previous animations if any
        const packets = container.querySelectorAll('.data-packet');
        packets.forEach(p => p.remove());

        const spawnPacket = () => {
            const activeSlide = document.querySelector('.slide.active');
            if (!activeSlide || activeSlide.id !== 'simulation') return;

            const packet = document.createElement('div');
            packet.className = 'data-packet';
            packet.style.position = 'absolute';
            packet.style.width = '4px';
            packet.style.height = '4px';
            packet.style.background = 'var(--primary)';
            packet.style.borderRadius = '50%';
            packet.style.boxShadow = '0 0 10px var(--primary)';
            
            // Random start position around the core
            const angle = Math.random() * Math.PI * 2;
            const distance = 200 + Math.random() * 100;
            const startX = 125 + Math.cos(angle) * distance;
            const startY = 125 + Math.sin(angle) * distance;
            
            packet.style.left = `${startX}px`;
            packet.style.top = `${startY}px`;
            container.appendChild(packet);

            // Animate to center (125, 125)
            gsap.to(packet, {
                duration: 1 + Math.random(),
                left: '125px',
                top: '125px',
                opacity: 0,
                scale: 0.2,
                ease: "power2.in",
                onComplete: () => {
                    packet.remove();
                    // Pulse core on impact
                    gsap.to('#theo-core', { scale: 1.3, duration: 0.1, yoyo: true, repeat: 1 });
                }
            });

            setTimeout(spawnPacket, 100);
        };

        for(let i=0; i<5; i++) spawnPacket();
    },

    nextSlide() {
        if (this.currentSlideIdx < this.slides.length - 1) {
            this.revealSlide(this.currentSlideIdx + 1, 'next');
        }
    },

    prevSlide() {
        if (this.currentSlideIdx > 0) {
            this.revealSlide(this.currentSlideIdx - 1, 'prev');
        }
    },

    bindEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') this.nextSlide();
            if (e.key === 'ArrowLeft') this.prevSlide();
        });

        // Sophisticated Cursor Light with Delay
        const light = document.getElementById('cursor-light');
        const dot = document.getElementById('cursor-dot');
        
        const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const mouse = { x: pos.x, y: pos.y };
        const speed = 0.08;

        const fp_x = gsap.quickSetter(light, "x", "px");
        const fp_y = gsap.quickSetter(light, "y", "px");
        const d_x = gsap.quickSetter(dot, "x", "px");
        const d_y = gsap.quickSetter(dot, "y", "px");

        window.addEventListener("mousemove", e => {    
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        gsap.ticker.add(() => {
            const dt = 1.0 - Math.pow(1.0 - speed, gsap.ticker.deltaRatio()); 
            pos.x += (mouse.x - pos.x) * dt;
            pos.y += (mouse.y - pos.y) * dt;
            fp_x(pos.x);
            fp_y(pos.y);
            d_x(mouse.x);
            d_y(mouse.y);
        });
    }
};

window.onload = () => app.init();
