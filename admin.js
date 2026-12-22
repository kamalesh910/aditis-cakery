/* =========================================
   Aditi's Cakery — Admin Dashboard Logic
   ========================================= */
(() => {
  'use strict';

  const mockOrders = [
    {
      orderNumber: 'AC-2026-01024',
      customer: 'Priya Sharma',
      phone: '+91 98765 43210',
      cake: '1 kg Vanilla',
      pickup: '20 Dec, 2–4 PM',
      status: 'confirmed',
      payment: 'Paid',
    },
    {
      orderNumber: 'AC-2026-01023',
      customer: 'Rohan Mehta',
      phone: '+91 91234 56789',
      cake: '1.5 kg Chocolate',
      pickup: '21 Dec, 10–12 PM',
      status: 'quotation_sent',
      payment: 'Pending',
    },
    {
      orderNumber: 'AC-2026-01022',
      customer: 'Anita Desai',
      phone: '+91 99887 76655',
      cake: '2 kg Red Velvet',
      pickup: '22 Dec, 4–6 PM',
      status: 'under_review',
      payment: 'Not Requested',
    },
    {
      orderNumber: 'AC-2026-01021',
      customer: 'Kabir Singh',
      phone: '+91 90011 22334',
      cake: '0.5 kg Butterscotch',
      pickup: '20 Dec, 12–2 PM',
      status: 'ready',
      payment: 'Paid',
    },
    {
      orderNumber: 'AC-2026-01020',
      customer: 'Sneha Iyer',
      phone: '+91 98765 11223',
      cake: '1 kg Strawberry',
      pickup: '19 Dec, 6–8 PM',
      status: 'collected',
      payment: 'Paid',
    },
    {
      orderNumber: 'AC-2026-01019',
      customer: 'Vikram Patel',
      phone: '+91 99112 23344',
      cake: '2 kg Vanilla',
      pickup: '23 Dec, 10–12 PM',
      status: 'new',
      payment: 'Not Requested',
    },
    {
      orderNumber: 'AC-2026-01018',
      customer: 'Neha Kapoor',
      phone: '+91 98223 34455',
      cake: '1.5 kg Pineapple',
      pickup: '21 Dec, 2–4 PM',
      status: 'cancelled',
      payment: 'Refunded',
    },
  ];

  const mockCatalogue = [
    { category: 'Birthday', title: 'Classic Vanilla Birthday', price: '₹1,200 / kg' },
    { category: 'Anniversary', title: 'Rose & Almond Anniversary', price: '₹1,450 / kg' },
    { category: 'Wedding', title: 'Tiered Wedding Dream', price: '₹1,800 / kg' },
    { category: 'Cartoon', title: 'Kids Cartoon Cake', price: '₹1,100 / kg' },
    { category: 'Floral', title: 'Fresh Floral Buttercream', price: '₹1,350 / kg' },
    { category: 'Photo', title: 'Edible Photo Cake', price: '₹1,250 / kg' },
  ];

  const loginView = document.getElementById('login-view');
  const appView = document.getElementById('app-view');
  const loginForm = document.getElementById('admin-login-form');
  const currentUserEl = document.getElementById('current-user');

  const DEMO_EMAIL = 'staff@aditiscakery.example';
  const DEMO_PASS = 'demo123';

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('admin-email').value.trim();
      const password = document.getElementById('admin-password').value;

      if (email === DEMO_EMAIL && password === DEMO_PASS) {
        loginView.classList.add('hidden');
        appView.classList.remove('hidden');
        currentUserEl.textContent = 'Staff';
        initApp();
      } else {
        alert('Invalid demo credentials. Use staff@aditiscakery.example / demo123');
      }
    });
  }

  const navItems = document.querySelectorAll('.nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');
  const pageTitle = document.getElementById('page-title');

  const initApp = () => {
    renderDashboard();
    renderOrders();
    renderCatalogue();
    setupNav();
  };

  const setupNav = () => {
    navItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetView = item.dataset.view;
        navItems.forEach((n) => n.classList.remove('active'));
        item.classList.add('active');
        viewPanels.forEach((v) => v.classList.remove('active'));
        document.getElementById(`view-${targetView}`).classList.add('active');
        const titles = {
          dashboard: 'Dashboard',
          orders: 'Orders',
          catalogue: 'Catalogue',
          settings: 'Settings',
        };
        if (pageTitle) pageTitle.textContent = titles[targetView] || 'Dashboard';
        if (targetView === 'orders') renderOrders();
        if (targetView === 'catalogue') renderCatalogue();
        const sidebar = document.querySelector('.admin-sidebar');
        if (sidebar) sidebar.classList.remove('open');
      });
    });
  };

  const renderDashboard = () => {
    const total = mockOrders.length;
    const review = mockOrders.filter((o) => o.status === 'new' || o.status === 'under_review').length;
    const quote = mockOrders.filter((o) => o.status === 'quotation_sent').length;
    const confirmed = mockOrders.filter((o) => o.status === 'confirmed' || o.status === 'ready').length;

    setStat('stat-total', total);
    setStat('stat-review', review);
    setStat('stat-quote', quote);
    setStat('stat-confirmed', confirmed);

    renderRecentTable();
    renderPickupTable();
  };

  const setStat = (id, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    let current = 0;
    const duration = 800;
    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.floor(progress * value);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  };

  const renderRecentTable = () => {
    const wrap = document.getElementById('recent-table');
    if (!wrap) return;
    const recent = [...mockOrders].slice(0, 5);
    wrap.innerHTML = recent.map((o) => `
      <div class="review-row" style="border-bottom:1px solid var(--color-border); padding:10px 0; font-size:0.9rem;">
        <span style="color:var(--color-brand-dark); font-weight:600;">${o.orderNumber}</span>
        <span style="color:var(--color-text-secondary);">${o.customer}</span>
        <span class="status-badge status-${o.status}" style="float:none; display:inline-block; margin-left:auto;">${formatStatus(o.status)}</span>
      </div>
    `).join('');
  };

  const renderPickupTable = () => {
    const wrap = document.getElementById('pickup-table');
    if (!wrap) return;
    const today = mockOrders.filter((o) => o.status === 'ready' || o.status === 'confirmed');
    wrap.innerHTML = today.map((o) => `
      <div class="review-row" style="border-bottom:1px solid var(--color-border); padding:10px 0; font-size:0.9rem;">
        <span style="color:var(--color-brand-dark); font-weight:600;">${o.customer}</span>
        <span style="color:var(--color-text-secondary);">${o.pickup}</span>
        <span class="status-badge status-${o.status}" style="float:none; display:inline-block; margin-left:auto;">${formatStatus(o.status)}</span>
      </div>
    `).join('');
  };

  const renderOrders = () => {
    const tbody = document.getElementById('orders-table-body');
    const search = document.getElementById('order-search');
    const filter = document.getElementById('order-filter');
    if (!tbody) return;
    const applyFilters = () => {
      const q = (search.value || '').toLowerCase();
      const f = filter.value;
      const filtered = mockOrders.filter((o) => {
        const matchText =
          o.orderNumber.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.phone.includes(q);
        const matchStatus = f === 'all' || o.status === f;
        return matchText && matchStatus;
      });
      tbody.innerHTML = filtered.map((o) => `
        <tr>
          <td><strong style="color:var(--color-brand-dark);">${o.orderNumber}</strong></td>
          <td>${o.customer}</td>
          <td>${o.phone}</td>
          <td>${o.cake}</td>
          <td>${o.pickup}</td>
          <td><span class="status-badge status-${o.status}">${formatStatus(o.status)}</span></td>
          <td><span style="color:${o.payment === 'Paid' ? 'var(--color-success)' : 'var(--color-text-secondary)'}">${o.payment}</span></td>
          <td>
            <button class="btn btn-outline" style="padding:6px 12px; font-size:0.85rem;" onclick="alert('Order detail view would open here for ${o.orderNumber}')">View</button>
          </td>
        </tr>
      `).join('');
    };
    if (search) search.addEventListener('input', applyFilters);
    if (filter) filter.addEventListener('change', applyFilters);
    applyFilters();
  };

  const renderCatalogue = () => {
    const grid = document.getElementById('admin-cake-grid');
    if (!grid) return;
    grid.innerHTML = mockCatalogue.map((c, i) => `
      <div class="cake-card animate-fade-in-up" style="animation-delay:${i * 0.08}s">
        <div class="cake-card-image"></div>
        <div class="cake-card-content">
          <span class="cake-card-category">${c.category}</span>
          <h3 class="cake-card-title">${c.title}</h3>
          <div class="cake-card-price">${c.price}</div>
        </div>
      </div>
    `).join('');
  };

  const btnSave = document.getElementById('btn-save-settings');
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      alert('Settings saved (demo). In production, this would update the backend business_settings table.');
    });
  }

  const formatStatus = (s) => {
    const map = {
      new: 'New Enquiry',
      under_review: 'Under Review',
      quotation_sent: 'Quotation Sent',
      confirmed: 'Confirmed',
      ready: 'Ready for Pickup',
      collected: 'Collected',
      cancelled: 'Cancelled',
    };
    return map[s] || s;
  };

  // ---------- Admin Mobile Sidebar Toggle ----------
  const adminToggle = document.getElementById('admin-nav-toggle');
  const adminSidebar = document.querySelector('.admin-sidebar');

  if (adminToggle && adminSidebar) {
    adminToggle.addEventListener('click', () => {
      const isOpen = adminSidebar.classList.contains('open');
      adminToggle.classList.toggle('open');
      adminSidebar.classList.toggle('open');
      adminToggle.setAttribute('aria-expanded', String(!isOpen));
      // Hamburger animation
      const burgers = adminToggle.querySelectorAll('.hamburger');
      if (!isOpen) {
        burgers[0].style.transform = 'translateY(7px) rotate(45deg)';
        burgers[1].style.opacity = '0';
        burgers[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        burgers[0].style.transform = 'none';
        burgers[1].style.opacity = '1';
        burgers[2].style.transform = 'none';
      }
    });
  }

})();
