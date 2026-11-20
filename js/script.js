// script.js - Complete JavaScript for SOMADEVI ANGKOR RESORT & SPA

document.addEventListener("DOMContentLoaded", function () {
  // ========== STICKY NAVBAR ==========
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 80) {
        navbar.classList.add("shadow-md", "bg-white/95");
      } else {
        navbar.classList.remove("shadow-md", "bg-white/95");
      }
    });
  }

  // ========== MOBILE MENU ==========
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  let menuOpen = false;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      menuOpen = !menuOpen;
      mobileMenu.classList.toggle("open");
      mobileMenu.style.maxHeight = menuOpen ? mobileMenu.scrollHeight + "px" : "0";
      menuBtn.innerHTML = menuOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });

    document.querySelectorAll("#mobile-menu a").forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        mobileMenu.style.maxHeight = "0";
        menuOpen = false;
        if (menuBtn) {
          menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
      });
    });
  }

  // ========== DARK MODE TOGGLE ==========
  const themeToggle = document.getElementById("theme-toggle");
  const themeToggleDesktop = document.getElementById("theme-toggle-desktop");

  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
    applyDarkModeStyles();
    updateThemeIcons(true);
  }

  function applyDarkModeStyles() {
    const isDark = document.documentElement.classList.contains("dark");
    
    // ===== NAVBAR - FITTING DARK STYLE =====
    if (navbar) {
      if (isDark) {
        navbar.style.background = 'rgba(26, 26, 46, 0.95)';
        navbar.style.backdropFilter = 'blur(16px)';
        navbar.style.borderBottomColor = 'rgba(255,255,255,0.06)';
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
        
        // Navbar text colors for dark mode
        document.querySelectorAll('#navbar .text-rose-700').forEach(el => {
          el.style.color = '#fca5a5';
        });
        document.querySelectorAll('#navbar .text-yellow-600').forEach(el => {
          el.style.color = '#fcd34d';
        });
        document.querySelectorAll('#navbar .text-rose-600\\/80').forEach(el => {
          el.style.color = 'rgba(252, 165, 165, 0.8)';
        });
        document.querySelectorAll('#navbar .text-rose-700').forEach(el => {
          el.style.color = '#fca5a5';
        });
        document.querySelectorAll('#navbar .heading-font.text-rose-700').forEach(el => {
          el.style.color = '#fca5a5';
        });
        document.querySelectorAll('#navbar .heading-font.text-yellow-600').forEach(el => {
          el.style.color = '#fcd34d';
        });
        
        // Logo background
        document.querySelectorAll('#navbar .bg-gradient-to-br.from-rose-100.to-rose-50').forEach(el => {
          el.style.background = 'linear-gradient(to bottom right, #2a2a44, #1a1a2e)';
          el.style.borderColor = 'rgba(252, 165, 165, 0.2)';
        });
        
        // Resort & SPA badge
        document.querySelectorAll('#navbar .bg-rose-50\\/20').forEach(el => {
          el.style.backgroundColor = 'rgba(252, 165, 165, 0.1)';
          el.style.borderColor = 'rgba(252, 165, 165, 0.1)';
          el.style.color = 'rgba(252, 165, 165, 0.8)';
        });
        
        // Mobile menu button
        document.querySelectorAll('#navbar .text-rose-700.text-2xl, #navbar .text-rose-700.text-xl').forEach(el => {
          el.style.color = '#fca5a5';
        });
        
        // Book Now button
        document.querySelectorAll('#navbar .bg-gradient-to-r.from-yellow-500.to-yellow-600').forEach(el => {
          el.style.background = 'linear-gradient(to right, #d4af37, #b8942e)';
        });
      } else {
        navbar.style.background = '';
        navbar.style.backdropFilter = '';
        navbar.style.borderBottomColor = '';
        navbar.style.boxShadow = '';
        
        document.querySelectorAll('#navbar .text-rose-700').forEach(el => {
          el.style.color = '';
        });
        document.querySelectorAll('#navbar .text-yellow-600').forEach(el => {
          el.style.color = '';
        });
        document.querySelectorAll('#navbar .text-rose-600\\/80').forEach(el => {
          el.style.color = '';
        });
        document.querySelectorAll('#navbar .bg-gradient-to-br.from-rose-100.to-rose-50').forEach(el => {
          el.style.background = '';
          el.style.borderColor = '';
        });
        document.querySelectorAll('#navbar .bg-rose-50\\/20').forEach(el => {
          el.style.backgroundColor = '';
          el.style.borderColor = '';
          el.style.color = '';
        });
        document.querySelectorAll('#navbar .text-rose-700.text-2xl, #navbar .text-rose-700.text-xl').forEach(el => {
          el.style.color = '';
        });
        document.querySelectorAll('#navbar .bg-gradient-to-r.from-yellow-500.to-yellow-600').forEach(el => {
          el.style.background = '';
        });
      }
    }

    // ===== MOBILE MENU =====
    if (mobileMenu) {
      if (isDark) {
        mobileMenu.style.background = 'rgba(26, 26, 46, 0.99)';
        mobileMenu.style.borderTopColor = 'rgba(255,255,255,0.05)';
      } else {
        mobileMenu.style.background = '';
        mobileMenu.style.borderTopColor = '';
      }
    }

    // ===== BODY BACKGROUND =====
    if (isDark) {
      document.body.style.backgroundColor = '#12121f';
      document.body.style.color = '#d4d4d4';
    } else {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    }

    // ===== CONTENT SECTIONS =====
    document.querySelectorAll('section:not(#home), .container, .max-w-7xl, .bg-white, .bg-cream, .bg-cream-light, .bg-gray-50, .bg-gray-100, .bg-white\\/95, .bg-white\\/98, .bg-white\\/20, .bg-white\\/10, #booking-form, .fade-in, .card, .testimonial-card, .gallery-item').forEach(el => {
      if (el.closest('#navbar') || el.closest('footer')) return;
      if (isDark) {
        el.style.backgroundColor = '#12121f';
        el.style.color = '#d4d4d4';
      } else {
        el.style.backgroundColor = '';
        el.style.color = '';
      }
    });

    // ===== CHAT WINDOW =====
    const chatWindow = document.getElementById('chat-window');
    if (chatWindow) {
      if (isDark) {
        chatWindow.style.backgroundColor = '#1a1a2e';
        chatWindow.style.borderColor = 'rgba(255,255,255,0.08)';
        chatWindow.style.color = '#d4d4d4';
      } else {
        chatWindow.style.backgroundColor = '';
        chatWindow.style.borderColor = '';
        chatWindow.style.color = '';
      }
    }

    // ===== CHAT MESSAGES =====
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
      if (isDark) {
        chatMessages.style.backgroundColor = '#0d0d1a';
      } else {
        chatMessages.style.backgroundColor = '';
      }
    }

    // ===== CHAT BOT MESSAGES =====
    document.querySelectorAll('#chat-messages .bg-white').forEach(el => {
      if (isDark) {
        el.style.backgroundColor = '#2a2a44';
        el.style.color = '#d4d4d4';
      } else {
        el.style.backgroundColor = '';
        el.style.color = '';
      }
    });

    // ===== CHAT TEXT =====
    document.querySelectorAll('#chat-messages .text-gray-700, #chat-messages .text-gray-600').forEach(el => {
      if (isDark) {
        el.style.color = '#c4c4c4';
      } else {
        el.style.color = '';
      }
    });

    // ===== SUCCESS MODAL =====
    const successModal = document.getElementById('success-modal');
    if (successModal) {
      const modalContent = successModal.querySelector('.bg-white');
      if (modalContent) {
        if (isDark) {
          modalContent.style.backgroundColor = '#1a1a2e';
          modalContent.style.border = '1px solid rgba(255,255,255,0.08)';
          modalContent.style.color = '#d4d4d4';
        } else {
          modalContent.style.backgroundColor = '';
          modalContent.style.border = '';
          modalContent.style.color = '';
        }
      }
    }

    // ===== INPUT FIELDS =====
    document.querySelectorAll('#booking-form input, #booking-form select, #booking-form textarea, #chat-input').forEach(el => {
      if (isDark) {
        el.style.backgroundColor = '#2a2a44';
        el.style.color = '#d4d4d4';
        el.style.borderColor = 'rgba(255,255,255,0.08)';
        el.style.placeholderColor = 'rgba(255,255,255,0.3)';
      } else {
        el.style.backgroundColor = '';
        el.style.color = '';
        el.style.borderColor = '';
        el.style.placeholderColor = '';
      }
    });

    // ===== QUICK REPLY BUTTONS =====
    document.querySelectorAll('.quick-reply').forEach(el => {
      if (isDark) {
        el.style.backgroundColor = '#2a2a44';
        el.style.color = '#c4c4c4';
        el.style.borderColor = 'rgba(255,255,255,0.08)';
      } else {
        el.style.backgroundColor = '';
        el.style.color = '';
        el.style.borderColor = '';
      }
    });

    // ===== DOT INDICATORS =====
    document.querySelectorAll('.dot').forEach(el => {
      if (isDark) {
        el.style.backgroundColor = 'rgba(255,255,255,0.15)';
        el.style.borderColor = 'rgba(212,175,55,0.2)';
      } else {
        el.style.backgroundColor = '';
        el.style.borderColor = '';
      }
    });

    // ===== SLIDE ARROWS =====
    document.querySelectorAll('.slide-arrow').forEach(el => {
      if (isDark) {
        el.style.backgroundColor = 'rgba(212,175,55,0.15)';
        el.style.borderColor = 'rgba(212,175,55,0.3)';
      } else {
        el.style.backgroundColor = '';
        el.style.borderColor = '';
      }
    });

    // ===== SLIDE COUNTER =====
    const slideCounter = document.querySelector('.slide-counter');
    if (slideCounter && isDark) {
      slideCounter.style.background = 'rgba(0,0,0,0.5)';
      slideCounter.style.color = 'rgba(255,255,255,0.8)';
      slideCounter.style.borderColor = 'rgba(212,175,55,0.2)';
    } else if (slideCounter) {
      slideCounter.style.background = '';
      slideCounter.style.color = '';
      slideCounter.style.borderColor = '';
    }

    // ===== HERO GRADIENT =====
    const heroGradient = document.querySelector('.hero-gradient');
    if (heroGradient && isDark) {
      heroGradient.style.background = 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.3) 100%)';
    } else if (heroGradient) {
      heroGradient.style.background = '';
    }

    // ===== LIGHTBOX =====
    const lightbox = document.getElementById('lightbox');
    if (lightbox && isDark) {
      lightbox.style.background = 'rgba(0,0,0,0.85)';
    } else if (lightbox) {
      lightbox.style.background = '';
    }

    // ===== CHAT TOGGLE BUTTON =====
    const chatToggle = document.getElementById('chat-toggle');
    if (chatToggle && isDark) {
      chatToggle.style.background = 'linear-gradient(to right, #065f46, #064e3b)';
    } else if (chatToggle) {
      chatToggle.style.background = '';
    }

    // ===== MODAL TEXT =====
    const modalText = document.querySelector('#success-modal .text-gray-500');
    if (modalText && isDark) {
      modalText.style.color = '#a0a0a0';
    } else if (modalText) {
      modalText.style.color = '';
    }

    // ===== CHAT HEADER =====
    const chatHeader = document.querySelector('#chat-window .bg-gradient-to-r');
    if (chatHeader && isDark) {
      chatHeader.style.background = 'linear-gradient(to right, #065f46, #064e3b)';
    } else if (chatHeader) {
      chatHeader.style.background = '';
    }

    // ===== FOOTER - KEEP ORIGINAL =====
    // Do NOT override footer styles - keep as is
  }

  function updateThemeIcons(isDark) {
    const icon = isDark ? "fa-sun" : "fa-moon";
    if (themeToggle) themeToggle.innerHTML = `<i class="fas ${icon}"></i>`;
    if (themeToggleDesktop)
      themeToggleDesktop.innerHTML = `<i class="fas ${icon}"></i>`;
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeIcons(isDark);
    applyDarkModeStyles();
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }
  if (themeToggleDesktop) {
    themeToggleDesktop.addEventListener("click", toggleTheme);
  }

  // ========== ACTIVE NAVIGATION LINK ==========
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  navLinks.forEach(link => {
    link.classList.remove('active', 'text-yellow-600');
    link.classList.add('text-rose-700');
    link.style.setProperty('--tw-after-w', '0%');
    link.classList.remove('after:w-full');
  });

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    const cleanLinkHref = linkHref ? linkHref.replace(/^\.?\//, '') : '';
    
    if (cleanLinkHref === currentPage) {
      link.classList.add('active');
      link.classList.remove('text-rose-700');
      link.classList.add('text-yellow-600');
      link.style.setProperty('--tw-after-w', '100%');
      link.classList.add('after:w-full');
    }
  });

  // ========== SCROLL ANIMATIONS ==========
  const fadeElements = document.querySelectorAll(".fade-in");

  function checkFade() {
    fadeElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add("visible");
      }
    });
  }
  window.addEventListener("scroll", checkFade);
  window.addEventListener("load", checkFade);

  // ========== TESTIMONIAL SLIDER ==========
  const slider = document.getElementById("testimonial-slider");
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");
  let slideIndex = 0;
  const slides = slider ? slider.children.length : 0;
  let autoSlideInterval;

  function updateSlider() {
    if (!slider) return;
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  }

  function nextSlide() {
    if (!slider) return;
    slideIndex = (slideIndex + 1) % slides;
    updateSlider();
  }

  function prevSlide() {
    if (!slider) return;
    slideIndex = (slideIndex - 1 + slides) % slides;
    updateSlider();
  }

  if (prevBtn && nextBtn && slides > 0) {
    prevBtn.addEventListener("click", function () {
      prevSlide();
      resetAutoSlide();
    });
    nextBtn.addEventListener("click", function () {
      nextSlide();
      resetAutoSlide();
    });
  }

  function startAutoSlide() {
    if (slides > 1) {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  if (slides > 0) {
    startAutoSlide();
  }

  // ========== HERO SLIDESHOW WITH ARROWS (FASTER + ZOOM OUT) ==========
  const heroSlides = document.querySelectorAll('.slide');
  const totalSlides = heroSlides.length;
  let currentSlide = 0;
  let heroSlideInterval;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    heroSlides.forEach(s => s.classList.remove('active'));
    heroSlides[index].classList.add('active');
    currentSlide = index;
    document.getElementById('currentSlideNum').textContent = index + 1;
  }

  function nextHeroSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevHeroSlide() {
    goToSlide(currentSlide - 1);
  }

  function startHeroSlideshow() {
    if (heroSlideInterval) clearInterval(heroSlideInterval);
    heroSlideInterval = setInterval(nextHeroSlide, 4500);
  }

  if (heroSlides.length > 0) {
    document.getElementById('totalSlidesNum').textContent = totalSlides;
    goToSlide(0);
    startHeroSlideshow();

    document.getElementById('nextSlide').addEventListener('click', function() {
      clearInterval(heroSlideInterval);
      nextHeroSlide();
      startHeroSlideshow();
    });
    document.getElementById('prevSlide').addEventListener('click', function() {
      clearInterval(heroSlideInterval);
      prevHeroSlide();
      startHeroSlideshow();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowRight') {
        clearInterval(heroSlideInterval);
        nextHeroSlide();
        startHeroSlideshow();
      }
      if (e.key === 'ArrowLeft') {
        clearInterval(heroSlideInterval);
        prevHeroSlide();
        startHeroSlideshow();
      }
    });

    let touchStartX = 0;
    let touchEndX = 0;
    const hero = document.getElementById('home');
    hero.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].screenX;
    });
    hero.addEventListener('touchend', function(e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        clearInterval(heroSlideInterval);
        if (diff > 0) nextHeroSlide();
        else prevHeroSlide();
        startHeroSlideshow();
      }
    });

    hero.addEventListener('mouseenter', function() {
      if (heroSlideInterval) clearInterval(heroSlideInterval);
    });
    hero.addEventListener('mouseleave', startHeroSlideshow);
  }

  // ========== GALLERY LIGHTBOX ==========
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const img = this.querySelector("img");
      if (img && lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightbox.classList.remove("hidden");
        lightbox.classList.add("flex");
        document.body.style.overflow = "hidden";
      }
    });
  });

  window.closeLightbox = function () {
    if (lightbox) {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.style.overflow = "";
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  // ========== BOOKING FORM VALIDATION ==========
  const bookingForm = document.getElementById("booking-form");
  const successModal = document.getElementById("success-modal");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.querySelector('input[type="text"]');
      const email = this.querySelector('input[type="email"]');
      const phone = this.querySelector('input[type="tel"]');
      const date = this.querySelector('input[type="date"]');
      const time = this.querySelector('input[type="time"]');

      if (!name || !name.value.trim()) {
        alert("Please enter your full name.");
        if (name) name.focus();
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailPattern.test(email.value.trim())) {
        alert("Please enter a valid email address.");
        if (email) email.focus();
        return;
      }

      if (!phone || phone.value.trim().length < 8) {
        alert("Please enter a valid phone number (min 8 digits).");
        if (phone) phone.focus();
        return;
      }

      if (!date || !date.value) {
        alert("Please select a date.");
        if (date) date.focus();
        return;
      }
      if (!time || !time.value) {
        alert("Please select a time.");
        if (time) time.focus();
        return;
      }

      if (successModal) {
        successModal.classList.remove("hidden");
        successModal.classList.add("flex");
        document.body.style.overflow = "hidden";
      }
      this.reset();
    });
  }

  window.closeSuccess = function () {
    if (successModal) {
      successModal.classList.add("hidden");
      successModal.classList.remove("flex");
      document.body.style.overflow = "";
    }
  };

  if (successModal) {
    successModal.addEventListener("click", function (e) {
      if (e.target === this) {
        closeSuccess();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSuccess();
    }
  });

  // ========== BACK TO TOP BUTTON ==========
  const backToTop = document.getElementById("back-to-top");

  if (backToTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 600) {
        backToTop.classList.remove("opacity-0", "pointer-events-none");
        backToTop.classList.add("opacity-100");
      } else {
        backToTop.classList.add("opacity-0", "pointer-events-none");
        backToTop.classList.remove("opacity-100");
      }
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ========== SMOOTH SCROLLING ==========
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  // ========== CHAT WIDGET ==========
  const chatToggle = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.getElementById('chat-close');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');

  if (chatToggle && chatWindow) {
    chatToggle.addEventListener('click', function() {
      chatWindow.classList.toggle('hidden');
      chatWindow.classList.toggle('scale-95');
      setTimeout(() => {
        chatWindow.classList.toggle('scale-100');
      }, 10);
    });

    if (chatClose) {
      chatClose.addEventListener('click', function() {
        chatWindow.classList.add('hidden');
      });
    }

    function sendMessage() {
      if (!chatInput || !chatMessages) return;
      const message = chatInput.value.trim();
      if (!message) return;

      const userDiv = document.createElement('div');
      userDiv.className = 'flex items-end justify-end space-x-2';
      userDiv.innerHTML = `
        <div class="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl rounded-tr-none px-4 py-2 max-w-[85%]">
          <p class="text-sm">${message}</p>
        </div>
      `;
      chatMessages.appendChild(userDiv);
      chatInput.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;

      setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = 'flex items-start space-x-2';
        botDiv.innerHTML = `
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW1QAbAV73eC8xgnumX0Vm3XvCulIJNUXY4XoqlA8cWg&s=10" 
            alt="Bot" 
            class="w-8 h-8 rounded-full border border-gray-200 object-cover flex-shrink-0" />
          <div class="bg-white rounded-2xl rounded-tl-none px-4 py-2 shadow-sm max-w-[85%]">
            <p class="text-sm text-gray-700">Thank you for your message! 🧖‍♀️</p>
            <p class="text-sm text-gray-600 mt-1">Our team will get back to you shortly. In the meantime, would you like to <a href="booking.html" class="text-emerald-600 font-semibold hover:underline">book an appointment</a>?</p>
          </div>
        `;
        chatMessages.appendChild(botDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    }

    if (chatSend) {
      chatSend.addEventListener('click', sendMessage);
    }

    if (chatInput) {
      chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          sendMessage();
        }
      });
    }

    document.querySelectorAll('.quick-reply').forEach(btn => {
      btn.addEventListener('click', function() {
        if (chatInput) {
          chatInput.value = this.textContent.trim();
          sendMessage();
        }
      });
    });
  }

  console.log("🌿 SOMADEVI ANGKOR RESORT & SPA — Where luxury meets tranquility.");
});