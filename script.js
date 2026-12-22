/* =========================================
   Aditi's Cakery — Site Interactivity
   ========================================= */
(() => {
  'use strict';

  // ---------- Smooth Scroll-Up on Page Load ----------
  // Start at #how-it-works (showing decorative cakes/process),
  // then smoothly scroll up to #home (top of page).
  const revealScroll = () => {
    const howItWorks = document.getElementById('how-it-works');
    const home = document.getElementById('home');
    if (howItWorks) {
      window.scrollTo({ top: howItWorks.offsetTop - 80, behavior: 'auto' });
      setTimeout(() => {
        if (home) {
          window.scrollTo({ top: home.offsetTop, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 600);
    }
  };

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', revealScroll);
  } else {
    revealScroll();
  }

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 72,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---------- Mobile Menu Toggle ----------
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---------- Animated Counter for Hero Stats ----------
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      element.textContent = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  const observerOptions = { threshold: 0.5, rootMargin: '0px 0px -100px 0px' };
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.getAttribute('data-target');
        animateValue(el, 0, target, 1500);
        statsObserver.unobserve(el);
      }
    });
  }, observerOptions);

  statNumbers.forEach((el) => statsObserver.observe(el));

  // ---------- Scroll Reveal Animations ----------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
  );

  document.querySelectorAll('.animate-fade-in-up').forEach((el) => {
    revealObserver.observe(el);
  });

  // ---------- Cake Catalogue Data ----------
  const catalogue = [
    {
      category: 'Birthday',
      title: 'Classic Vanilla Birthday',
      price: '₹1,200 / kg',
      desc: 'Soft vanilla sponge with buttercream frosting and fresh berries.'
    },
    {
      category: 'Anniversary',
      title: 'Rose & Almond Anniversary',
      price: '₹1,450 / kg',
      desc: 'Delicate rose-flavoured cake with almond crumble and edible gold leaf.'
    },
    {
      category: 'Wedding',
      title: 'Tiered Wedding Dream',
      price: '₹1,800 / kg',
      desc: 'Multi-tier fondant cake with sugar flowers for your big day.'
    },
    {
      category: 'Cartoon',
      title: 'Kids Cartoon Cake',
      price: '₹1,100 / kg',
      desc: 'Fun themed cake with your child’s favourite characters.'
    },
    {
      category: 'Floral',
      title: 'Fresh Floral Buttercream',
      price: '₹1,350 / kg',
      desc: 'Hand-piped buttercream flowers in seasonal colours.'
    },
    {
      category: 'Photo',
      title: 'Edible Photo Cake',
      price: '₹1,250 / kg',
      desc: 'Print your favourite memory onto a delicious cake topper.'
    }
  ];

  const cakeGrid = document.getElementById('cake-grid');

  if (cakeGrid) {
    catalogue.forEach((cake, index) => {
      const card = document.createElement('article');
      card.className = 'cake-card animate-fade-in-up';
      card.style.animationDelay = `${index * 0.08}s`;
      card.innerHTML = `
        <div class="cake-card-image"></div>
        <div class="cake-card-content">
          <span class="cake-card-category">${cake.category}</span>
          <h3 class="cake-card-title">${cake.title}</h3>
          <div class="cake-card-price">${cake.price}</div>
          <p style="color:var(--color-text-secondary); font-size:0.9rem; margin-top:8px;">${cake.desc}</p>
          <a href="order.html?catalogId=${index}&weight=1kg" class="btn btn-primary btn-large" style="margin-top:12px; text-align:center; width:100%; display:block;">Order This Cake</a>
        </div>
      `;
      cakeGrid.appendChild(card);
    });
  }

  // ---------- Smooth reveal class for injected cards ----------
  const injectedCards = document.querySelectorAll('.cake-card.animate-fade-in-up');
  injectedCards.forEach((el) => revealObserver.observe(el));

})();
