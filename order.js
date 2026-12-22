// Aditi's Cakery — Multi-step Order Form → WhatsApp
(() => {
  'use strict';

  const form = document.getElementById('order-form-el');
  const steps = document.querySelectorAll('.form-step');
  const progressSteps = document.querySelectorAll('.progress-step');
  let currentStep = 1;
  const totalSteps = 3;

  // --- Catalogue pre-fill from URL params (e.g. order.html?catalogId=0&weight=1kg) ---
  const urlParams = new URLSearchParams(window.location.search);
  const catalogIdParam = urlParams.get('catalogId');
  const catalogWeightParam = urlParams.get('weight');

  const catalogue = [
    { category: 'Birthday', title: 'Classic Vanilla Birthday', price: '₹1,200 / kg' },
    { category: 'Anniversary', title: 'Rose & Almond Anniversary', price: '₹1,450 / kg' },
    { category: 'Wedding', title: 'Tiered Wedding Dream', price: '₹1,800 / kg' },
    { category: 'Cartoon', title: 'Kids Cartoon Cake', price: '₹1,100 / kg' },
    { category: 'Floral', title: 'Fresh Floral Buttercream', price: '₹1,350 / kg' },
    { category: 'Photo', title: 'Edible Photo Cake', price: '₹1,250 / kg' }
  ];

  let isCatalogOrder = false;

  const catalogNotice = document.getElementById('catalog-order-notice');
  const catalogTitleEl = document.getElementById('catalog-item-title');
  const catalogWeightEl = document.getElementById('catalog-item-weight');
  const catalogIdInput = document.getElementById('catalog-id');
  const cakeWeightInput = document.getElementById('cake-weight');

  if (catalogIdParam !== null && catalogue[catalogIdParam]) {
    isCatalogOrder = true;
    const item = catalogue[catalogIdParam];
    catalogIdInput.value = catalogIdParam;
    cakeWeightInput.value = catalogWeightParam || '1kg';

    if (catalogNotice && catalogTitleEl && catalogWeightEl) {
      catalogTitleEl.textContent = item.title;
      catalogWeightEl.textContent = catalogWeightParam || '1kg';
      catalogNotice.style.display = 'block';
    }

    const occasionSelect = document.getElementById('occasion');
    for (let i = 0; i < occasionSelect.options.length; i++) {
      if (occasionSelect.options[i].value === item.category.toLowerCase()) {
        occasionSelect.selectedIndex = i;
        break;
      }
    }
    document.getElementById('design-description').placeholder =
      `Catalogue design: ${item.title}`;
  }

  function showStep(stepNum) {
    steps.forEach((step, idx) => {
      step.classList.toggle('active', idx + 1 === stepNum);
    });
    progressSteps.forEach((step, idx) => {
      step.classList.toggle('active', idx + 1 <= stepNum);
    });
    currentStep = stepNum;

    const prevBtn = document.querySelector('[prev-step]');
    const nextBtn = document.querySelector('[next-step]');
    const confirmBtn = document.getElementById('confirm-order-btn');

    if (stepNum === 1) {
      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'inline-block';
      if (confirmBtn) confirmBtn.style.display = 'none';
    } else if (stepNum === 2) {
      if (prevBtn) prevBtn.style.display = 'inline-block';
      if (nextBtn) nextBtn.style.display = 'inline-block';
      if (confirmBtn) confirmBtn.style.display = 'none';
    } else if (stepNum === 3) {

      if (prevBtn) prevBtn.style.display = 'none';
      if (nextBtn) nextBtn.style.display = 'none';
      if (confirmBtn) confirmBtn.style.display = 'inline-block';
      populateReview();
    }
  }

  function populateReview() {
          console.log("In Preview "+  document.getElementById('review-name').textContent +" "+ document.getElementById('review-date').textContent + " for "+ document.getElementById('review-occasion').textContent )
    document.getElementById('review-name').textContent =
      document.getElementById('customer-name').value.trim() || 'Not provided';
    document.getElementById('review-occasion').textContent =
      document.getElementById('occasion').value || 'Not specified';
    document.getElementById('review-size').textContent =
      document.getElementById('cake-size').value || 'Not specified';
    document.getElementById('review-flavour').textContent =
      document.getElementById('cake-flavour').value || 'Not specified';
    document.getElementById('review-date').textContent =
      document.getElementById('pickup-date').value || 'Not specified';
    document.getElementById('review-time').textContent =
      document.getElementById('pickup-time').value || 'Not specified';
    document.getElementById('review-design').textContent =
      document.getElementById('design-description').value.trim() || 'No special instructions';
  }

  document.querySelectorAll('[next-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep < totalSteps) showStep(currentStep + 1);
    });
  });

  document.querySelectorAll('[prev-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 1) showStep(currentStep - 1);
    });
  });

  // Build WhatsApp message from current form data
  function buildWhatsAppMessage() {
    const name = document.getElementById('customer-name').value.trim();
    // const phone = document.getElementById('phone-number').value.trim();
    // const email = document.getElementById('email-address').value.trim() || 'Not provided';
    const occasion = document.getElementById('occasion').value.trim() || 'Not specified';
    const pickupDate = document.getElementById('pickup-date').value || 'Not specified';
    const pickupTime = document.getElementById('pickup-time').value || 'Not specified';
    const cakeSize = document.getElementById('cake-size').value || 'Not specified';
    const cakeFlavour = document.getElementById('cake-flavour').value || 'Not specified';
    const designDescription = document.getElementById('design-description').value.trim() || 'No special instructions';
    const allergyNotes = document.getElementById('allergy-notes').value.trim() || 'Not provided';
    const catalogIdVal = document.getElementById('catalog-id').value || '';
    const cakeWeightVal = document.getElementById('cake-weight').value || '';

    let msg = `Hello Aditi's Cakery,

I would like to place an order.

Details
Name: ${name}
Occasion: ${occasion}

Cake Details`;

    if (isCatalogOrder && catalogIdVal) {
      msg += `\nCatalogue Item: #${catalogIdVal}`;
      if (cakeWeightVal) msg += `\nWeight: ${cakeWeightVal}`;
    } else {
      msg += `\nCake Size: ${cakeSize}
Flavour: ${cakeFlavour}`;
    }

    msg += `

Preferred Date: ${pickupDate}
Preferred Time: ${pickupTime}

Requirment Note
${designDescription}

Allergy Notes: ${allergyNotes}

Thank you!`;
 console.log("Message Set on Whatsapp"+ msg)
    return msg;
  }

  // Modal elements
  const confirmModal = document.getElementById('confirm-modal');
  const confirmMsgPreview = document.getElementById('confirm-msg-preview');
  const confirmOrderBtn = document.getElementById('confirm-order-btn');
  const cancelConfirmBtn = document.getElementById('cancel-confirm-btn');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');

  let currentMessage = '';

  // Show confirmation modal at review stage
  confirmOrderBtn.addEventListener('click', () => {
    currentMessage = buildWhatsAppMessage();
    // confirmMsgPreview.textContent = currentMessage;
    confirmModal.style.display = 'flex';
  });

  // Close modal
  cancelConfirmBtn.addEventListener('click', () => {
    confirmModal.style.display = 'none';
  });

  // Send WhatsApp from modal
  sendWhatsappBtn.addEventListener('click', () => {
    const whatsappUrl = `https://wa.me/+919322944368?text=${encodeURIComponent(currentMessage)}`;
    window.open(whatsappUrl, '_blank');
    confirmModal.style.display = 'none';
    form.reset();
    showStep(1);
  });

  // Close modal when clicking backdrop
  document.querySelector('.confirm-modal-backdrop').addEventListener('click', () => {
    confirmModal.style.display = 'none';
  });

  // Prevent form submission (we use buttons now)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
  });

  // Initialize
  showStep(1);
})();
