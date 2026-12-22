// FOODZO - Main Application Logic & UI Handlers

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTableSessionBanner();
  updateCartCounters();
  initToastContainer();
  initStaffAccessModal();
  protectStaffPages();
});

// Toast notification helper
function showToast(message, type = 'info') {
  let container = document.getElementById('foodzo-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'foodzo-toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  const icon = type === 'success' ? '<i class="fa-solid fa-circle-check" style="color:#2A9D8F;"></i>' : type === 'warning' ? '<i class="fa-solid fa-triangle-exclamation" style="color:#E09F3E;"></i>' : '<i class="fa-solid fa-circle-info" style="color:var(--primary-orange);"></i>';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
window.showToast = showToast;

// Navbar interactive behavior & Role-Based Access
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  // Create subtle dark overlay backdrop for mobile if not exists
  let backdrop = document.querySelector('.mobile-nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'mobile-nav-backdrop';
    document.body.appendChild(backdrop);
  }

  // Prepend mobile sidebar header with close button if on mobile drawer
  if (navLinks && !navLinks.querySelector('.mobile-sidebar-header')) {
    const headerEl = document.createElement('div');
    headerEl.className = 'mobile-sidebar-header';
    headerEl.innerHTML = `
      <div class="mobile-sidebar-title">
        <span style="font-size:1.3rem;">🍽️</span> FOODZO Menu
      </div>
      <button class="mobile-close-btn" aria-label="Close navigation">&times;</button>
    `;
    navLinks.insertBefore(headerEl, navLinks.firstChild);

    headerEl.querySelector('.mobile-close-btn').addEventListener('click', closeMobileNav);
  }

  function openMobileNav() {
    navLinks?.classList.add('active');
    backdrop?.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeMobileNav() {
    navLinks?.classList.remove('active');
    backdrop?.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    backdrop.addEventListener('click', closeMobileNav);

    // Auto-close drawer when clicking on any navigation link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 960) {
          closeMobileNav();
        }
      });
    });

    // Close drawer on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMobileNav();
      }
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) {
      closeMobileNav();
    }
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  renderUserNavState();
  window.addEventListener('foodzo-auth-changed', renderUserNavState);
}

function renderUserNavState() {
  const user = FoodzoDB.getCurrentUser();
  const authNavSlot = document.getElementById('nav-user-slot');
  const staffLinksSlot = document.getElementById('nav-staff-slot');

  const currentPath = window.location.pathname;
  const isSubFolder = currentPath.includes('/pages/');
  const pagesPrefix = isSubFolder ? '' : 'pages/';

  // 1. Render Staff Navigation if User is Admin or Kitchen Staff
  if (staffLinksSlot) {
    if (user && (user.role === 'admin' || user.role === 'kitchen')) {
      staffLinksSlot.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px;">
          <a href="${pagesPrefix}admin.html" class="nav-link" style="color:var(--primary-orange); font-weight:700;"><i class="fa-solid fa-gear" style="margin-right:4px;"></i> Admin Suite</a>
          <a href="${pagesPrefix}kitchen.html" class="nav-link" style="color:#2A9D8F; font-weight:700;"><i class="fa-solid fa-kitchen-set" style="margin-right:4px;"></i> Kitchen KDS</a>
        </div>
      `;
    } else {
      staffLinksSlot.innerHTML = ''; // Hidden from regular guests
    }
  }

  // 2. Render Profile / Sign In Pill
  if (authNavSlot) {
    if (user) {
      const roleBadge = user.role === 'admin' ? ' (Admin)' : user.role === 'kitchen' ? ' (Chef)' : '';
      authNavSlot.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <a href="${pagesPrefix}profile.html" class="btn btn-outline btn-sm" style="display:flex; align-items:center; gap:6px;">
            <i class="fa-regular fa-circle-user"></i> <span>${user.name.split(' ')[0]}${roleBadge}</span>
          </a>
        </div>
      `;
    } else {
      authNavSlot.innerHTML = `
        <a href="${pagesPrefix}login.html" class="btn btn-outline btn-sm"><i class="fa-solid fa-arrow-right-to-bracket" style="margin-right:4px;"></i> Sign In</a>
      `;
    }
  }
}

// Table Session Tracking & Header Banner
function initTableSessionBanner() {
  const activeTable = FoodzoDB.getTableSession();
  const banner = document.getElementById('table-active-banner');
  const tableDisplaySpan = document.getElementById('banner-table-number');

  if (activeTable && banner && tableDisplaySpan) {
    banner.classList.remove('hidden');
    tableDisplaySpan.textContent = `Table ${activeTable}`;
  }

  const clearBtn = document.getElementById('banner-clear-table');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      FoodzoDB.clearTableSession();
      if (banner) banner.classList.add('hidden');
      showToast('Switched to standard ordering mode (Dine-in table cleared).');
    });
  }

  window.addEventListener('foodzo-table-changed', (e) => {
    const newTable = e.detail.tableNumber;
    if (newTable && banner && tableDisplaySpan) {
      banner.classList.remove('hidden');
      tableDisplaySpan.textContent = `Table ${newTable}`;
    } else if (banner) {
      banner.classList.add('hidden');
    }
  });
}

// Update Cart Badge Counters Across Pages
function updateCartCounters() {
  const totals = FoodzoDB.getCartTotals();
  const counters = document.querySelectorAll('.cart-count-badge');
  counters.forEach(badge => {
    badge.textContent = totals.totalItems;
    badge.style.display = totals.totalItems > 0 ? 'flex' : 'none';
  });
}
window.addEventListener('foodzo-cart-updated', updateCartCounters);

function initToastContainer() {
  if (!document.getElementById('foodzo-toast-container')) {
    const container = document.createElement('div');
    container.id = 'foodzo-toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
}

// Quick Add To Cart function
function handleQuickAddToCart(itemId, e) {
  if (e) e.stopPropagation();
  const item = FoodzoDB.getMenuItem(itemId);
  if (!item) return;

  FoodzoDB.addToCart(item, 1, '');
  showToast(`Added "${item.name}" to your order!`, 'success');
  updateAllCardActionButtons();
}
window.handleQuickAddToCart = handleQuickAddToCart;

// Quantity Increment from Card (+ button)
function handleCardIncrement(itemId, e) {
  if (e) e.stopPropagation();
  FoodzoDB.updateCartQuantity(itemId, 1, '');
  const item = FoodzoDB.getMenuItem(itemId);
  showToast(`Added another ${item ? item.name : 'item'}!`, 'info');
  updateAllCardActionButtons();
}
window.handleCardIncrement = handleCardIncrement;

// Quantity Decrement from Card (- button)
function handleCardDecrement(itemId, e) {
  if (e) e.stopPropagation();
  FoodzoDB.updateCartQuantity(itemId, -1, '');
  const item = FoodzoDB.getMenuItem(itemId);
  showToast(`Removed 1x ${item ? item.name : 'item'}`, 'info');
  updateAllCardActionButtons();
}
window.handleCardDecrement = handleCardDecrement;

// Helper to get total quantity of an item currently in cart
function getItemCartQuantity(itemId) {
  const cart = FoodzoDB.getCart();
  return cart
    .filter(c => c.id === itemId)
    .reduce((sum, c) => sum + c.quantity, 0);
}
window.getItemCartQuantity = getItemCartQuantity;

// Generates the HTML for Card Action (Either "+ Add" button or "[-] [qty] [+]" stepper)
function renderCardActionButton(itemId, customClass = 'btn btn-primary btn-sm') {
  const qty = getItemCartQuantity(itemId);
  if (qty > 0) {
    return `
      <div class="card-qty-stepper" data-item-id="${itemId}" onclick="event.stopPropagation();">
        <button type="button" class="stepper-btn-minus" title="Remove one" onclick="handleCardDecrement('${itemId}', event)">&minus;</button>
        <span class="card-qty-val">${qty}</span>
        <button type="button" class="stepper-btn-plus" title="Add one more" onclick="handleCardIncrement('${itemId}', event)">+</button>
      </div>
    `;
  }
  return `
    <button class="${customClass}" onclick="handleQuickAddToCart('${itemId}', event)">
      + Add
    </button>
  `;
}
window.renderCardActionButton = renderCardActionButton;

// Re-sync all card action slots on the active page whenever cart changes
function updateAllCardActionButtons() {
  document.querySelectorAll('.card-action-btn-slot').forEach(slot => {
    const itemId = slot.getAttribute('data-item-id');
    const customClass = slot.getAttribute('data-btn-class') || 'btn btn-primary btn-sm';
    if (itemId) {
      slot.innerHTML = renderCardActionButton(itemId, customClass);
    }
  });
}
window.updateAllCardActionButtons = updateAllCardActionButtons;
window.addEventListener('foodzo-cart-updated', updateAllCardActionButtons);

// Modal Quick Details View for food
function openFoodDetailModal(itemId) {
  const item = FoodzoDB.getMenuItem(itemId);
  if (!item) return;

  let modal = document.getElementById('food-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'food-detail-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close-btn" onclick="closeFoodDetailModal()">&times;</button>
      <div style="height: 280px; overflow: hidden; position: relative;">
        <img src="${item.image}" alt="${item.name}" style="width:100%; height:100%; object-fit:cover;">
        <span class="card-badge ${item.dietary === 'Veg' ? 'badge-special' : 'badge-bestseller'}" style="position: absolute; bottom: 16px; left: 16px;">
          ${item.dietary}
        </span>
      </div>
      <div style="padding: 28px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <h2 style="font-family: var(--font-serif); font-size:1.6rem; color:var(--text-charcoal);">${item.name}</h2>
          <span style="font-size:1.5rem; font-weight:800; color:var(--primary-orange);">₹${item.price}</span>
        </div>
        <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6; margin-bottom:20px;">${item.description}</p>
        
        <div style="display:flex; gap:18px; margin-bottom:20px; font-size:0.88rem; background:var(--bg-cream); padding:12px 16px; border-radius:var(--radius-md);">
          <div>⏱️ <strong>Prep Time:</strong> ${item.prepTime}</div>
          <div>🔥 <strong>Calories:</strong> ${item.calories}</div>
          <div>⭐ <strong>Rating:</strong> ${item.rating} (${item.reviewsCount} reviews)</div>
        </div>

        <div style="margin-bottom:20px;">
          <label style="font-weight:700; font-size:0.88rem; display:block; margin-bottom:6px;">Fresh Ingredients & Spices:</label>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${(item.ingredients || []).map(ing => `<span style="background:white; border:1px solid var(--border-color); padding:4px 10px; border-radius:var(--radius-full); font-size:0.8rem;">${ing}</span>`).join('')}
          </div>
        </div>

        <div style="margin-bottom:24px;">
          <label for="modal-instructions" style="font-weight:700; font-size:0.88rem; display:block; margin-bottom:6px;">Special Kitchen Requests (e.g., less spicy, extra butter, no onion):</label>
          <input type="text" id="modal-instructions" placeholder="E.g., Kam teekha, extra green chutney, no garlic" class="form-input">
        </div>

        <div style="display:flex; gap:14px; align-items:center;">
          <div class="quantity-stepper">
            <button onclick="decrementModalQty()">-</button>
            <span id="modal-qty-val">1</span>
            <button onclick="incrementModalQty()">+</button>
          </div>
          <button class="btn btn-primary" style="flex:1;" onclick="confirmAddFromModal('${item.id}')">
            <span>Add to Order</span> &bull; <span id="modal-total-price">₹${item.price}</span>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  window.currentModalItem = item;
  window.currentModalQty = 1;
}
window.openFoodDetailModal = openFoodDetailModal;

function closeFoodDetailModal() {
  const modal = document.getElementById('food-detail-modal');
  if (modal) modal.classList.remove('active');
}
window.closeFoodDetailModal = closeFoodDetailModal;

function incrementModalQty() {
  window.currentModalQty = (window.currentModalQty || 1) + 1;
  updateModalPriceUI();
}
window.incrementModalQty = incrementModalQty;

function decrementModalQty() {
  if (window.currentModalQty > 1) {
    window.currentModalQty--;
    updateModalPriceUI();
  }
}
window.decrementModalQty = decrementModalQty;

function updateModalPriceUI() {
  const qtyEl = document.getElementById('modal-qty-val');
  const priceEl = document.getElementById('modal-total-price');
  if (qtyEl && priceEl && window.currentModalItem) {
    qtyEl.textContent = window.currentModalQty;
    const total = (window.currentModalItem.price * window.currentModalQty);
    priceEl.textContent = `₹${total}`;
  }
}

function confirmAddFromModal(itemId) {
  const instructions = document.getElementById('modal-instructions')?.value || '';
  const item = window.currentModalItem || FoodzoDB.getMenuItem(itemId);
  FoodzoDB.addToCart(item, window.currentModalQty || 1, instructions);
  closeFoodDetailModal();
  showToast(`Added ${window.currentModalQty || 1}x ${item.name} to order!`, 'success');
}
window.confirmAddFromModal = confirmAddFromModal;

// ===================================================================
// STAFF ACCESS GATEWAY & ROUTE GUARD
// Universal Staff Password: 1234 (Hidden from UI)
// ===================================================================

function initStaffAccessModal() {
  if (document.getElementById('staff-access-modal')) return;

  const modal = document.createElement('div');
  modal.id = 'staff-access-modal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-card" style="max-width:440px; padding:32px; text-align:center;">
      <button class="modal-close-btn" onclick="closeStaffModal()">&times;</button>
      <div style="font-size:2.8rem; margin-bottom:12px;">🔐</div>
      <h2 style="font-family:var(--font-serif); font-size:1.6rem; color:var(--text-charcoal); margin-bottom:8px;">Staff & Manager Access</h2>
      <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:20px;">
        Restricted to restaurant staff. Please enter your security password to proceed:
      </p>

      <div class="form-group" style="text-align:left;">
        <label class="form-label">Select Destination:</label>
        <select id="staff-dest-select" class="form-input" style="margin-bottom:14px;">
          <option value="admin">Admin Control Suite</option>
          <option value="kitchen">Kitchen Display System (KDS)</option>
        </select>
        <label class="form-label">Enter Staff Password:</label>
        <input type="password" id="staff-pin-input" class="form-input" placeholder="••••••••" style="text-align:center; font-size:1.3rem; letter-spacing:3px;">
      </div>

      <div style="display:flex; gap:10px; margin-top:20px;">
        <button class="btn btn-outline" style="flex:1;" onclick="closeStaffModal()">Cancel</button>
        <button class="btn btn-primary" style="flex:1;" onclick="verifyStaffPIN()">Verify & Enter</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function openStaffModal() {
  const modal = document.getElementById('staff-access-modal');
  if (modal) {
    modal.classList.add('active');
    const input = document.getElementById('staff-pin-input');
    if (input) {
      input.value = '';
      input.focus();
    }
  }
}
window.openStaffModal = openStaffModal;

function closeStaffModal() {
  const modal = document.getElementById('staff-access-modal');
  if (modal) modal.classList.remove('active');
}
window.closeStaffModal = closeStaffModal;

function verifyStaffPIN() {
  const pin = document.getElementById('staff-pin-input')?.value.trim();
  const dest = document.getElementById('staff-dest-select')?.value || 'admin';
  const isSub = window.location.pathname.includes('/pages/');
  const prefix = isSub ? '' : 'pages/';

  // STRICT PASSWORD CHECK: 1234
  if (pin === '1234') {
    FoodzoDB.setCurrentUser({
      name: dest === 'admin' ? 'Restaurant Manager' : 'Chef Ranveer',
      email: dest === 'admin' ? 'admin@foodzo.in' : 'kitchen@foodzo.in',
      phone: '+91 99999 00000',
      role: dest,
      joined: new Date().toLocaleDateString()
    });
    showToast('Password Verified! Redirecting...', 'success');
    closeStaffModal();
    setTimeout(() => {
      window.location.href = dest === 'admin' ? `${prefix}admin.html` : `${prefix}kitchen.html`;
    }, 400);
  } else {
    showToast('Incorrect Password! Please enter the correct password.', 'warning');
    const input = document.getElementById('staff-pin-input');
    if (input) {
      input.value = '';
      input.focus();
    }
  }
}
window.verifyStaffPIN = verifyStaffPIN;

// Protect Direct URL access to admin.html and kitchen.html
function protectStaffPages() {
  const path = window.location.pathname.toLowerCase();
  const user = FoodzoDB.getCurrentUser();

  if (path.includes('admin.html')) {
    if (!user || user.role !== 'admin') {
      showStaffAccessGate('Admin Suite', 'admin');
    }
  } else if (path.includes('kitchen.html')) {
    if (!user || (user.role !== 'kitchen' && user.role !== 'admin')) {
      showStaffAccessGate('Kitchen Display System (KDS)', 'kitchen');
    }
  }
}

function showStaffAccessGate(portalName, requiredRole) {
  document.body.innerHTML = `
    <div style="min-height:100vh; display:flex; align-items:center; justify-content:center; background:#FFF9F2; font-family:'Plus Jakarta Sans', sans-serif; padding:20px;">
      <div style="max-width:440px; width:100%; background:white; padding:40px 30px; border-radius:20px; box-shadow:0 12px 36px rgba(0,0,0,0.08); text-align:center; border:1px solid #EBDDCF;">
        <div style="font-size:3rem; margin-bottom:12px;">🔒</div>
        <h2 style="font-size:1.6rem; color:#1E1E24; margin-bottom:8px;">Staff Password Required</h2>
        <p style="font-size:0.9rem; color:#6B6D76; line-height:1.5; margin-bottom:20px;">
          <strong>${portalName}</strong> is restricted. Please enter the staff password to continue:
        </p>

        <input type="password" id="gate-pin-input" placeholder="Enter Password..." style="width:100%; padding:14px; text-align:center; font-size:1.3rem; letter-spacing:3px; border:1.5px solid #EBDDCF; border-radius:12px; margin-bottom:18px; outline:none;">

        <button onclick="handleGateUnlock('${requiredRole}')" style="width:100%; padding:14px; background:#FF6B35; color:white; border:none; border-radius:12px; font-weight:700; font-size:1rem; cursor:pointer; box-shadow:0 8px 20px rgba(255,107,53,0.3); margin-bottom:12px;">
          Verify & Unlock
        </button>

        <a href="../index.html" style="font-size:0.85rem; color:#6B6D76; text-decoration:underline;">← Return to Guest Home</a>
      </div>
    </div>
  `;
}

function handleGateUnlock(requiredRole) {
  const pin = document.getElementById('gate-pin-input')?.value.trim();
  // STRICT PASSWORD CHECK: 1234
  if (pin === '1234') {
    FoodzoDB.setCurrentUser({
      name: requiredRole === 'admin' ? 'Restaurant Manager' : 'Chef Ranveer',
      email: requiredRole === 'admin' ? 'admin@foodzo.in' : 'kitchen@foodzo.in',
      phone: '+91 99999 00000',
      role: requiredRole,
      joined: new Date().toLocaleDateString()
    });
    location.reload();
  } else {
    alert('Incorrect Password! Please enter the correct password.');
    const input = document.getElementById('gate-pin-input');
    if (input) {
      input.value = '';
      input.focus();
    }
  }
}
window.handleGateUnlock = handleGateUnlock;
