// /* =============================================
//    BREWCRAFT — JAVASCRIPT
//    ============================================= */

// document.addEventListener('DOMContentLoaded', () => {

//   // ---- LOADER ----
//   const loader = document.getElementById('loader');
//   if (loader) {
//     setTimeout(() => {
//       loader.classList.add('hidden');
//     }, 2200);
//   }

//   // ---- NAVBAR SCROLL ----
//   const nav = document.getElementById('mainNav');
//   if (nav) {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         nav.classList.add('scrolled');
//       } else {
//         nav.classList.remove('scrolled');
//       }
//     };
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     handleScroll(); // run on load
//   }

//   // ---- BACK TO TOP ----
//   const btt = document.getElementById('backToTop');
//   if (btt) {
//     window.addEventListener('scroll', () => {
//       if (window.scrollY > 400) btt.classList.add('visible');
//       else btt.classList.remove('visible');
//     }, { passive: true });
//     btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
//   }

//   // ---- AOS SCROLL REVEAL ----
//   const aosElements = document.querySelectorAll('[data-aos]');
//   const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         const delay = parseInt(entry.target.dataset.aosDelay || '0');
//         setTimeout(() => {
//           entry.target.classList.add('aos-animate');
//         }, delay);
//         observer.unobserve(entry.target);
//       }
//     });
//   }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

//   aosElements.forEach(el => observer.observe(el));

//   // ---- AMBIENT PARTICLES ----
//   const particleContainer = document.getElementById('particles');
//   if (particleContainer) {
//     for (let i = 0; i < 18; i++) {
//       createParticle(particleContainer);
//     }
//   }

//   function createParticle(container) {
//     const p = document.createElement('div');
//     p.classList.add('particle');
//     const x = Math.random() * 100;
//     const duration = 8 + Math.random() * 12;
//     const delay = Math.random() * 10;
//     const size = 2 + Math.random() * 4;
//     p.style.cssText = `
//       left: ${x}%;
//       bottom: -20px;
//       width: ${size}px;
//       height: ${size}px;
//       animation-duration: ${duration}s;
//       animation-delay: ${delay}s;
//     `;
//     container.appendChild(p);
//   }

//   // ---- PARALLAX HERO ----
//   const heroSection = document.querySelector('.hero-section');
//   if (heroSection) {
//     window.addEventListener('scroll', () => {
//       const scrolled = window.scrollY;
//       const heroImg = heroSection.querySelector('.hero-coffee-img');
//       if (heroImg) {
//         heroImg.style.transform = `translateY(${scrolled * 0.1}px)`;
//       }
//     }, { passive: true });
//   }

//   // ---- MENU CATEGORY TABS ----
//   const tabs = document.querySelectorAll('.menu-tabs li');
//   const menuItems = document.querySelectorAll('.menu-item');

//   if (tabs.length && menuItems.length) {
//     tabs.forEach(tab => {
//       tab.addEventListener('click', () => {
//         tabs.forEach(t => t.classList.remove('active'));
//         tab.classList.add('active');
//         const cat = tab.dataset.cat;

//         menuItems.forEach(item => {
//           if (cat === 'all' || item.dataset.cat === cat) {
//             item.style.display = '';
//             item.style.animation = 'fadeInUp 0.4s ease forwards';
//           } else {
//             item.style.display = 'none';
//           }
//         });
//       });
//     });
//   }

//   // ---- CART TOAST ----
//   const cartToast = document.getElementById('cartToast');
//   window.addToCart = function(btn, name, price) {
//     if (!cartToast) return;
//     cartToast.textContent = `✓ ${name} added — ${price}`;
//     cartToast.classList.add('show');
//     setTimeout(() => cartToast.classList.remove('show'), 2500);
//   };

//   // ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
//   document.querySelectorAll('a[href^="#"]').forEach(link => {
//     link.addEventListener('click', (e) => {
//       const target = document.querySelector(link.getAttribute('href'));
//       if (target) {
//         e.preventDefault();
//         const offset = 80;
//         const top = target.getBoundingClientRect().top + window.scrollY - offset;
//         window.scrollTo({ top, behavior: 'smooth' });
//       }
//     });
//   });

//   // ---- NAVBAR CLOSE ON MOBILE CLICK ----
//   document.querySelectorAll('.nav-link').forEach(link => {
//     link.addEventListener('click', () => {
//       const navCollapse = document.querySelector('.navbar-collapse.show');
//       if (navCollapse) {
//         const bsCollapse = new bootstrap.Collapse(navCollapse, { toggle: false });
//         bsCollapse.hide();
//       }
//     });
//   });

//   // ---- FOOTER NEWSLETTER ----
//   document.querySelectorAll('.footer-newsletter button').forEach(btn => {
//     btn.addEventListener('click', () => {
//       const input = btn.previousElementSibling;
//       if (input && input.value && input.value.includes('@')) {
//         btn.textContent = '✓ Subscribed!';
//         btn.style.background = '#4caf87';
//         input.value = '';
//         setTimeout(() => {
//           btn.textContent = 'Subscribe';
//           btn.style.background = '';
//         }, 3000);
//       } else {
//         input.style.borderColor = 'rgba(255,100,100,0.5)';
//         setTimeout(() => input.style.borderColor = '', 1500);
//       }
//     });
//   });

//   // ---- CONTACT FORM ----
//   const contactBtn = document.querySelector('.contact-form-wrap .btn-luxury');
//   if (contactBtn) {
//     contactBtn.addEventListener('click', () => {
//       const inputs = document.querySelectorAll('.contact-form-wrap .luxury-input');
//       let filled = true;
//       inputs.forEach(inp => {
//         if (!inp.value.trim()) {
//           inp.style.borderColor = 'rgba(255,100,100,0.5)';
//           filled = false;
//           setTimeout(() => inp.style.borderColor = '', 1500);
//         }
//       });
//       if (filled) {
//         contactBtn.innerHTML = '✓ Message Sent! <i class="bi bi-check-circle-fill ms-2"></i>';
//         contactBtn.style.background = 'linear-gradient(135deg, #4caf87, #3a9b6f)';
//         inputs.forEach(inp => inp.value = '');
//         setTimeout(() => {
//           contactBtn.innerHTML = 'Send Message <i class="bi bi-send-fill ms-2"></i>';
//           contactBtn.style.background = '';
//         }, 3000);
//       }
//     });
//   }

//   // ---- CURSOR GLOW EFFECT ----
//   const glow = document.createElement('div');
//   glow.id = 'cursor-glow';
//   glow.style.cssText = `
//     position: fixed;
//     width: 300px;
//     height: 300px;
//     pointer-events: none;
//     z-index: 0;
//     border-radius: 50%;
//     background: radial-gradient(circle, rgba(192,139,92,0.06) 0%, transparent 70%);
//     transform: translate(-50%, -50%);
//     transition: left 0.15s ease, top 0.15s ease;
//     mix-blend-mode: screen;
//   `;
//   document.body.appendChild(glow);

//   document.addEventListener('mousemove', (e) => {
//     glow.style.left = e.clientX + 'px';
//     glow.style.top = e.clientY + 'px';
//   });

//   // ---- CSS animation for fade-in-up on menu filter ----
//   const style = document.createElement('style');
//   style.textContent = `
//     @keyframes fadeInUp {
//       from { opacity: 0; transform: translateY(20px); }
//       to { opacity: 1; transform: translateY(0); }
//     }
//   `;
//   document.head.appendChild(style);

// });