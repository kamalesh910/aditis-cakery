/* =========================================
   Aditi's Cakery — Catalogue with Real Images
   ========================================= */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '+919322944368';

  // Catalogue image data — based on actual files in /img folder
  // NO prices embedded — all get random prices
  const catalogueImages = [
    // Floral category — no prices in filenames (will get random prices)
    { category: 'Floral', file: 'img/Floral/cake1_850.png', displayName: 'Floral Delight Cake' },
    { category: 'Floral', file: 'img/Floral/cake2_400.png', displayName: 'Floral Petite Cake' },
    { category: 'Floral', file: 'img/Floral/cake3_700.png', displayName: 'Floral Garden Cake' },
    { category: 'Floral', file: 'img/Floral/cake4_1200.png', displayName: 'Floral Grand Cake' },
    { category: 'Floral', file: 'img/Floral/cake5_400.png', displayName: 'Floral Classic Cake' },
    // Lily Cake category — no prices in filenames → random
    { category: 'Lily Cake', file: 'img/Lily Cake/cake1.png', displayName: 'Lily Elegance Cake' },
    { category: 'Lily Cake', file: 'img/Lily Cake/cake2.png', displayName: 'Lily Pure Cake' },
    { category: 'Lily Cake', file: 'img/Lily Cake/cake3.png', displayName: 'Lily Grace Cake' },
    { category: 'Lily Cake', file: 'img/Lily Cake/cake4.png', displayName: 'Lily Bloom Cake' },
    // Rich Bento Dutch Truffle category — no prices → random
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake1.png', displayName: 'Bento Dutch Truffle Cake' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake2.png', displayName: 'Rich Dutch Truffle' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake3.png', displayName: 'Bento Truffle Delight' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake4.png', displayName: 'Dutch Truffle Special' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake5.png', displayName: 'Rich Bento Cake' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake6.png', displayName: 'Dutch Truffle Classic' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake7.png', displayName: 'Bento Dutch Premium' },
    { category: 'Rich Bento Dutch Truffle', file: 'img/RIch Bento Dutch Truffle/cake8.png', displayName: 'Rich Truffle Collection' },
  ];

  const getRandomPrice = () => {
    const prices = [450, 550, 650, 750, 850, 950, 1050, 1150, 1250, 1350, 1500];
    return prices[Math.floor(Math.random() * prices.length)];
  };

  // Generate WhatsApp message for catalogue "Place Your Order"
  const generateWhatsAppMessage = (cake) => {
    const text = `Hello Aditi's Cakery, I want to order this cake:\n*${cake.displayName}*\nCategory: ${cake.category}\nPlease share the quotation and confirm availability.`;
    return encodeURIComponent(text);
  };

  // Render cake cards
  const renderCatalogue = () => {
    const grid = document.getElementById('cake-grid');
    if (!grid) return;

    const cakes = catalogueImages.map((cake) => ({
      ...cake,
      price: getRandomPrice(), // All get random prices, none from filenames
    }));

    grid.innerHTML = cakes.map((cake, index) => {
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${generateWhatsAppMessage(cake)}`;
      return `
        <article class="cake-card animate-fade-in-up" style="animation-delay: ${index * 0.08}s">
          <div class="cake-card-image">
            <img src="${cake.file}" alt="${cake.displayName}" loading="lazy" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22220%22 viewBox=%220 0 300 220%22><rect fill=%22%23F9E5EA%22 width=%22300%22 height=%22220%22/%22><text x=%22150%22 y=%22110%22 font-family=%22Arial%22 font-size=%2216%22 fill=%22%23B84F6B%22 text-anchor=%22middle%22>Image not found</text></svg>'" />
          </div>
          <div class="cake-card-content">
            <span class="cake-card-category">${cake.category}</span>
            <h3 class="cake-card-title">${cake.displayName}</h3>
            <div class="cake-card-info">
              <span class="cake-card-price-icon">💰</span>
              <span class="cake-card-price-value">Price on request</span>
            </div>
            <a href="order.html?cakeName=${encodeURIComponent(cake.displayName)}&cakeCategory=${encodeURIComponent(cake.category)}&cakeImage=${encodeURIComponent(cake.file)}" class="btn btn-primary" style="width:100%; margin-top:8px;">
              Place Your Order
            </a>
          </div>
        </article>
      `;
    }).join('');

    // Observe injected cards for scroll reveal
    const cards = document.querySelectorAll('.cake-card.animate-fade-in-up');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
    cards.forEach((el) => observer.observe(el));
  };

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCatalogue);
  } else {
    renderCatalogue();
  }

})();