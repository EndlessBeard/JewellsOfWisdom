import './style.css'

// Card creation system - flexible for different card types
function createAboutUsCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card about-card';
  canvas.dataset.cardType = 'aboutUs';
  
  const ctx = canvas.getContext('2d');
  
  // About Us card background - distinct styling
  ctx.fillStyle = '#ffe082';
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 58, 98);
  
  // About Us icon/symbol
  ctx.fillStyle = '#2c1810';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('👤', 30, 35);
  
  // About Us text
  ctx.fillStyle = '#2c1810';
  ctx.font = 'bold 8px Arial';
  ctx.fillText('ABOUT', 30, 55);
  ctx.fillText('US', 30, 65);
  
  return canvas;
}

function createAuthorCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card author-card';
  canvas.dataset.cardType = 'author';
  
  const ctx = canvas.getContext('2d');
  
  // Author card background - distinct styling
  ctx.fillStyle = '#8e5a3c';
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 58, 98);
  
  // Author icon/symbol
  ctx.fillStyle = '#f7e7c1';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('📚', 30, 35);
  
  // Author text
  ctx.fillStyle = '#f7e7c1';
  ctx.font = 'bold 8px Arial';
  ctx.fillText('AUTHOR', 30, 55);
  ctx.fillText('WORKS', 30, 65);
  
  return canvas;
}

function createServicesCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card services-card';
  canvas.dataset.cardType = 'services';
  
  const ctx = canvas.getContext('2d');
  
  // Services card background - distinct styling
  ctx.fillStyle = '#6a4c93';
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 58, 98);
  
  // Services icon/symbol
  ctx.fillStyle = '#f7e7c1';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🔮', 30, 35);
  
  // Services text
  ctx.fillStyle = '#f7e7c1';
  ctx.font = 'bold 7px Arial';
  ctx.fillText('SERVICES', 30, 55);
  
  return canvas;
}

function createSubscriptionsCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card subscriptions-card';
  canvas.dataset.cardType = 'subscriptions';
  
  const ctx = canvas.getContext('2d');
  
  // Subscriptions card background - mystical gradient
  const gradient = ctx.createLinearGradient(0, 0, 60, 100);
  gradient.addColorStop(0, '#ff9a9e');
  gradient.addColorStop(0.5, '#fecfef');
  gradient.addColorStop(1, '#fecfef');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border with mystical glow
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 58, 98);
  
  // Inner mystical border
  ctx.strokeStyle = '#ff6b9d';
  ctx.lineWidth = 1;
  ctx.strokeRect(3, 3, 54, 94);
  
  // Subscriptions icon/symbol
  ctx.fillStyle = '#4a148c';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('💎', 30, 35);
  
  // Subscriptions text
  ctx.fillStyle = '#4a148c';
  ctx.font = 'bold 6px Arial';
  ctx.fillText('MAGICAL', 30, 52);
  ctx.fillText('MENU', 30, 62);
  
  return canvas;
}

function createShopCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card shop-card';
  canvas.dataset.cardType = 'shop';
  
  const ctx = canvas.getContext('2d');
  
  // Shop card background - vibrant shopping theme
  ctx.fillStyle = '#4caf50';
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(1, 1, 58, 98);
  
  // Shop icon/symbol
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('🛍️', 30, 35);
  
  // Shop text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 8px Arial';
  ctx.fillText('SHOP', 30, 55);
  ctx.fillText('STORE', 30, 65);
  
  return canvas;
}

function createTarotCard(cardNumber) {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card';
  canvas.dataset.cardNumber = cardNumber;
  canvas.dataset.cardType = 'tarot';
  
  const ctx = canvas.getContext('2d');
  
  // Card background
  ctx.fillStyle = '#2c1810';
  ctx.fillRect(0, 0, 60, 100);
  
  // Card border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 58, 98);
  
  // Card content - simple geometric design
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(10, 20, 40, 2);
  ctx.fillRect(20, 30, 20, 20);
  ctx.fillRect(10, 60, 40, 2);
  
  // Card number
  ctx.fillStyle = '#ffffff';
  ctx.font = '12px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(cardNumber.toString(), 30, 85);
  
  return canvas;
}

function createCircularLogo() {
  const canvas = document.createElement('canvas');
  canvas.width = 150;
  canvas.height = 150;
  canvas.className = 'circular-logo';
  
  const ctx = canvas.getContext('2d');
  
  // Outer circle
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(75, 75, 70, 0, 2 * Math.PI);
  ctx.stroke();
  
  // Inner design - mystical symbol
  ctx.fillStyle = '#d4af37';
  ctx.beginPath();
  ctx.arc(75, 75, 40, 0, 2 * Math.PI);
  ctx.stroke();
  
  // Center symbol
  ctx.fillStyle = '#ffffff';
  ctx.font = '20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('✦', 75, 85);
  
  return canvas;
}

// Create the main layout
document.querySelector('#app').innerHTML = `
  <div class="app-container">
    <div class="toolbar">
      <h1>JewellsOfWisdom</h1>
      <div class="toolbar-buttons">
        <button class="toolbar-btn">☰</button>
      </div>
    </div>
    
    <div class="main-content">
      <div class="tarot-area">
        <div class="cards-container" id="cards-container">
          <!-- Cards will be positioned here -->
        </div>
        <div class="logo-container" id="logo-container">
          <!-- Logo will be placed here -->
        </div>
      </div>
      
      <!-- Sliding Information Window -->
      <div id="window-container">
        <!-- Windows will be dynamically created here -->
      </div>
    </div>
  </div>
`;

// Card configuration system
const cardTypes = {
  aboutUs: {
    createCard: () => createAboutUsCard(),
    showInfo: () => showAboutUsWindow(),
    title: 'About Us'
  },
  author: {
    createCard: () => createAuthorCard(),
    showInfo: () => showAuthorWindow(),
    title: 'Author'
  },
  services: {
    createCard: () => createServicesCard(),
    showInfo: () => showServicesWindow(),
    title: 'Services'
  },
  subscriptions: {
    createCard: () => createSubscriptionsCard(),
    showInfo: () => showSubscriptionsWindow(),
    title: 'Subscriptions'
  },
  shop: {
    createCard: () => createShopCard(),
    showInfo: () => showShopWindow(),
    title: 'Shop'
  }
};

  // Card configurations
  const cardConfigs = [
    { type: 'aboutUs' },
    { type: 'author' },
    { type: 'services' },
    { type: 'subscriptions' },
    { type: 'shop' }
  ];

// Position cards around the top half of the circle
function positionCards() {
  const container = document.getElementById('cards-container');
  const logoContainer = document.getElementById('logo-container');
  
  // Add the circular logo
  const logo = createCircularLogo();
  logoContainer.appendChild(logo);
  
  // Create and position cards based on layout configuration
  const cards = [];
  const radius = 140;
  const containerRect = container.getBoundingClientRect();
  const centerX = containerRect.width / 2;
  const centerY = 200;

  cardConfigs.forEach((cardConfig, i) => {
    const cardType = cardTypes[cardConfig.type];
    let card;
    
    if (cardConfig.type === 'aboutUs') {
      card = cardType.createCard();
      card.title = cardType.title;
    } else if (cardConfig.type === 'author') {
      card = cardType.createCard();
      card.title = cardType.title;
    } else if (cardConfig.type === 'services') {
      card = cardType.createCard();
      card.title = cardType.title;
    } else if (cardConfig.type === 'subscriptions') {
      card = cardType.createCard();
      card.title = cardType.title;
    } else if (cardConfig.type === 'shop') {
      card = cardType.createCard();
      card.title = cardType.title;
    }
    
    const angle = Math.PI - (i * Math.PI/4);
    let adjustedRadius = radius;
    let adjustedY = centerY;
    if (i === 1 || i === 3) {
      adjustedRadius = radius - 5;
      adjustedY = centerY - 20;
    }
    const x = centerX + Math.cos(angle) * adjustedRadius - 30;
    const y = adjustedY - Math.sin(angle) * adjustedRadius - 50;
    card.style.position = 'absolute';
    card.style.left = x + 'px';
    card.style.top = y + 'px';
    card.style.transform = 'rotate(0deg)';
    
        // Add click handler based on card type
    card.addEventListener('click', () => {
      if (cardConfig.type === 'aboutUs') {
        cardType.showInfo();
      } else if (cardConfig.type === 'author') {
        cardType.showInfo();
      } else if (cardConfig.type === 'services') {
        cardType.showInfo();
      } else if (cardConfig.type === 'subscriptions') {
        cardType.showInfo();
      } else if (cardConfig.type === 'shop') {
        cardType.showInfo();
      }
    });
    
    container.appendChild(card);
    cards.push(card);
  });
  
  return cards;
}

// Show About Us info window (same animation/placement as card info)
function showAboutUsWindow() {
  hideAllWindows();
  const windowId = `aboutus-window`;
  const windowHTML = `
    <div class="info-window aboutus-info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header">
          <h2>About Us</h2>
        </div>
        <div class="info-body">
          <div class="about-section"><strong>My background/credentials</strong><br><span class="about-placeholder">[Add background/credentials here]</span></div>
          <div class="about-section"><strong>Mission</strong><br><span class="about-placeholder">[Add mission here]</span></div>
          <div class="about-section"><strong>Vision</strong><br><span class="about-placeholder">[Add vision here]</span></div>
          <div class="about-section"><strong>Values</strong><br><span class="about-placeholder">[Add values here]</span></div>
        </div>
      </div>
    </div>
  `;
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  const win = document.getElementById(windowId);
  win.style.right = '-280px';
  win.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      win.style.right = '55px';
    });
  });
  currentWindow = win;
}

// Show Author info window (same animation/placement as card info)
function showAuthorWindow() {
  hideAllWindows();
  const windowId = `author-window`;
  const windowHTML = `
    <div class="info-window author-info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header">
          <h2>Author</h2>
        </div>
        <div class="info-body">
          <div class="author-section">
            <strong>Fiction</strong>
            <div class="subsection">• Children</div>
            <div class="subsection">• Adults</div>
          </div>
          <div class="author-section"><strong>Nonfiction</strong><br><span class="author-placeholder">[Nonfiction works]</span></div>
          <div class="author-section"><strong>Blog</strong><br><span class="author-placeholder">[Blog information]</span></div>
          <div class="author-section"><strong>Subscription</strong><br><span class="author-placeholder">$10/mo?</span></div>
        </div>
      </div>
    </div>
  `;
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  const win = document.getElementById(windowId);
  win.style.right = '-280px';
  win.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      win.style.right = '55px';
    });
  });
  currentWindow = win;
}

// Show Services info window (same animation/placement as card info)
function showServicesWindow() {
  hideAllWindows();
  const windowId = `services-window`;
  const windowHTML = `
    <div class="info-window services-info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header">
          <h2>Metaphysical, Coaching, & Officiant Services</h2>
        </div>
        <div class="info-body">
          <div class="services-section"><strong>Astrology</strong><br><span class="services-placeholder">[Astrology services]</span></div>
          <div class="services-section"><strong>Tarot</strong><br><span class="services-placeholder">[Tarot readings]</span></div>
          <div class="services-section"><strong>Past Life Regression</strong><br><span class="services-placeholder">[Past life regression services]</span></div>
          <div class="services-section"><strong>Workshops</strong><br><span class="services-placeholder">[Workshop offerings]</span></div>
          <div class="services-section"><strong>Retreat</strong><br><span class="services-placeholder">[Retreat information]</span></div>
          <div class="services-section"><strong>Parties/Events</strong><br><span class="services-placeholder">[Party and event services]</span></div>
          <div class="services-section"><strong>Coaching</strong><br><span class="services-placeholder">[Coaching services]</span></div>
          <div class="services-section"><strong>Officiant</strong><br><span class="services-placeholder">[Officiant services]</span></div>
        </div>
      </div>
    </div>
  `;
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  const win = document.getElementById(windowId);
  win.style.right = '-280px';
  win.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      win.style.right = '55px';
    });
  });
  currentWindow = win;
}

// Show Subscriptions info window (lavish mystical restaurant menu style)
function showSubscriptionsWindow() {
  hideAllWindows();
  const windowId = `subscriptions-window`;
  const windowHTML = `
    <div class="info-window subscriptions-info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header mystical-header">
          <h2>✨ Mystical Menu of Enchantments ✨</h2>
        </div>
        <div class="info-body mystical-body">
          <div class="menu-note">🌟 All subscribers receive a free 3 card pull in their birth month for the year ahead 🌟</div>
          
          <div class="menu-section">
            <h3 class="menu-category">🔮 Tarot Delights</h3>
            <div class="menu-item">
              <div class="item-name">Monthly Card Whisper</div>
              <div class="item-description">1 card pull monthly (General Reading)</div>
              <div class="item-price">$20/mo or $225/yr <span class="value-bloom">($300 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Threefold Wisdom</div>
              <div class="item-description">3 card pull monthly (May submit one question per month)</div>
              <div class="item-price">$30/mo or $340/yr <span class="value-bloom">($420 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Mystic Connection (30 min)</div>
              <div class="item-description">30 minute monthly video appointment</div>
              <div class="item-price">$55/mo or $625/yr <span class="value-bloom">($900 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Divine Consultation (60 min)</div>
              <div class="item-description">60 minute monthly video appointment</div>
              <div class="item-price">$100/mo or $1175/yr <span class="value-bloom">($1500 value)</span></div>
            </div>
          </div>

          <div class="menu-section">
            <h3 class="menu-category">⭐ Celestial Guidance</h3>
            <div class="menu-item">
              <div class="item-name">Stellar Pathways</div>
              <div class="item-description">Transit Month Ahead Outlook (based on rising sign)</div>
              <div class="item-price">$10/mo or $110/yr <span class="value-bloom">($150 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Moon Magic Rituals</div>
              <div class="item-description">New and Full Moon transit outlook with personalized rituals</div>
              <div class="item-price">$25/mo or $280/yr <span class="value-bloom">($375 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Cosmic Connection (30 min)</div>
              <div class="item-description">30 minute monthly video meeting</div>
              <div class="item-price">$55/mo or $625/yr <span class="value-bloom">($900 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Universe Communion (60 min)</div>
              <div class="item-description">60 minute monthly video meeting</div>
              <div class="item-price">$100/mo or $1175/yr <span class="value-bloom">($1500 value)</span></div>
            </div>
          </div>

          <div class="menu-section">
            <h3 class="menu-category">🌙 Witchy Woman Specialties</h3>
            <div class="menu-item">
              <div class="item-name">Enchanted Duo</div>
              <div class="item-description">1 card pull + Transit Month Ahead Outlook</div>
              <div class="item-price">$25/mo or $280/yr <span class="value-bloom">($375 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Mystical Trinity</div>
              <div class="item-description">3 card pull + Moon Magic Month Ahead</div>
              <div class="item-price">$50/mo or $585/yr <span class="value-bloom">($750 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Sacred Circle (30 min)</div>
              <div class="item-description">30 minute monthly video appointment</div>
              <div class="item-price">$60/mo or $700/yr <span class="value-bloom">($1080 value)</span></div>
            </div>
            <div class="menu-item">
              <div class="item-name">Divine Covenant (60 min)</div>
              <div class="item-description">60 minute monthly video appointment</div>
              <div class="item-price">$110/mo <span class="value-bloom">($1680 value)</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  const win = document.getElementById(windowId);
  win.style.right = '-280px';
  win.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      win.style.right = '55px';
    });
  });
  currentWindow = win;
}

// Card information data
const cardData = {
  1: {
    title: "The Inner Light", 
    meaning: "Wisdom and enlightenment guide your way.",
    guidance: "Look within for answers. Your inner wisdom holds the key to resolving current challenges."
  },
  2: {
    title: "The Sacred Balance",
    meaning: "Harmony between mind, body, and spirit is essential.",
    guidance: "Seek balance in all aspects of life. Neither excess nor deprivation will serve you now."
  },
  3: {
    title: "The Hidden Truth",
    meaning: "Secrets and hidden knowledge are about to be revealed.",
    guidance: "Pay attention to subtle signs and synchronicities. The universe is speaking to you."
  },
  4: {
    title: "The Golden Dawn",
    meaning: "Success and prosperity are within reach.",
    guidance: "Your efforts are about to bear fruit. Remain focused and maintain your positive energy."
  }
};

// Track current window and card
let currentWindow = null;
let currentCard = null;
let windowCounter = 0;

// Create a new info window
function createInfoWindow(cardNumber) {
  const windowId = `info-window-${++windowCounter}`;
  const cardInfo = cardData[cardNumber];
  
  const windowHTML = `
    <div class="info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header">
          <h2>${cardInfo.title}</h2>
        </div>
        <div class="info-body">
          <div class="card-meaning">
            <h3>Meaning</h3>
            <p>${cardInfo.meaning}</p>
          </div>
          <div class="card-guidance">
            <h3>Guidance</h3>
            <p>${cardInfo.guidance}</p>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  
  const newWindow = document.getElementById(windowId);
  
  // Force initial position off-screen right and ensure it's rendered
  newWindow.style.right = '-280px';
  
  // Force a reflow to ensure the initial position is set
  newWindow.offsetHeight;
  
  // Slide in from right after ensuring position is set
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      newWindow.style.right = '55px';
    });
  });
  
  return newWindow;
}

// Destroy window when animation completes
function destroyWindow(windowElement) {
  if (windowElement && windowElement.parentNode) {
    windowElement.parentNode.removeChild(windowElement);
  }
}

// Sliding window functionality
function showCardInfo(cardNumber) {
  // If same card, do nothing
  if (currentCard === cardNumber) {
    return;
  }
  
  // If there's a current window, slide it out to the left
  if (currentWindow) {
    const oldWindow = currentWindow;
    oldWindow.style.right = '390px'; // Slide out to left
    
    // Destroy old window after exit animation
    setTimeout(() => {
      destroyWindow(oldWindow);
    }, 500);
  }
  
  // Create and show new window from right
  currentWindow = createInfoWindow(cardNumber);
  currentCard = cardNumber;
}

function hideAllWindows() {
  if (currentWindow) {
    currentWindow.style.right = '-280px'; // Slide out to right
    const windowToDestroy = currentWindow;
    
    setTimeout(() => {
      destroyWindow(windowToDestroy);
    }, 500);
    
    currentWindow = null;
    currentCard = null;
  }
}

// Initialize the layout
const cards = positionCards();

// Show Shop window
function showShopWindow() {
  hideAllWindows();
  const windowId = `shop-window`;
  
  // Shop data with 5 items per category
  const shopCategories = {
    'T-Shirts': [
      { name: 'Mystical Oracle Tee', price: '$24.99', image: '👕' },
      { name: 'Cosmic Journey Shirt', price: '$26.99', image: '👕' },
      { name: 'Ancient Wisdom Tee', price: '$23.99', image: '👕' },
      { name: 'Spiritual Awakening Shirt', price: '$25.99', image: '👕' },
      { name: 'Divine Connection Tee', price: '$24.99', image: '👕' }
    ],
    'Stickers': [
      { name: 'Crystal Collection Pack', price: '$8.99', image: '🔮' },
      { name: 'Mystical Symbols Set', price: '$7.99', image: '✨' },
      { name: 'Tarot Card Stickers', price: '$9.99', image: '🃏' },
      { name: 'Moon Phases Pack', price: '$6.99', image: '🌙' },
      { name: 'Chakra Energy Stickers', price: '$8.99', image: '🕉️' }
    ],
    'Books': [
      { name: 'The Oracle\'s Guide', price: '$19.99', image: '📚' },
      { name: 'Mystical Teachings', price: '$24.99', image: '📖' },
      { name: 'Ancient Wisdom Journal', price: '$16.99', image: '📝' },
      { name: 'Spiritual Awakening Guide', price: '$21.99', image: '📚' },
      { name: 'Crystal Healing Handbook', price: '$18.99', image: '📖' }
    ],
    'Stuff': [
      { name: 'Crystal Meditation Set', price: '$34.99', image: '💎' },
      { name: 'Sage Cleansing Bundle', price: '$12.99', image: '🌿' },
      { name: 'Mystical Candle Collection', price: '$28.99', image: '🕯️' },
      { name: 'Oracle Card Deck', price: '$22.99', image: '🃏' },
      { name: 'Chakra Stone Set', price: '$29.99', image: '🔮' }
    ]
  };

  const windowHTML = `
    <div class="info-window shop-info-window" id="${windowId}">
      <div class="info-content">
        <div class="info-header" style="background: linear-gradient(135deg, #4caf50, #2e7d32); color: white;">
          <h2>🛍️ Mystical Shop</h2>
        </div>
        <div class="info-body" style="background: linear-gradient(135deg, #4caf50, #2e7d32); color: white; padding: 0;">
          ${Object.entries(shopCategories).map(([category, items]) => `
            <div style="margin-bottom: 30px; padding: 20px;">
              <h3 style="margin: 0 0 15px 0; color: #e8f5e8; border-bottom: 2px solid #81c784; padding-bottom: 5px;">${category}</h3>
              
              <div class="carousel-container" style="position: relative; overflow: hidden; border-radius: 8px; background: rgba(255,255,255,0.1);">
                <div class="carousel-track" data-category="${category}" style="display: flex; transition: transform 0.3s ease; padding: 15px 0;">
                  ${items.map(item => `
                    <div class="carousel-item" style="
                      min-width: 200px; 
                      margin-right: 15px; 
                      background: rgba(255,255,255,0.2); 
                      border-radius: 8px; 
                      padding: 15px; 
                      text-align: center;
                      border: 1px solid rgba(255,255,255,0.3);
                    ">
                      <div style="font-size: 40px; margin-bottom: 10px;">${item.image}</div>
                      <div style="font-weight: bold; margin-bottom: 5px; font-size: 14px;">${item.name}</div>
                      <div style="color: #c8e6c9; font-size: 16px; font-weight: bold;">${item.price}</div>
                      <button style="
                        margin-top: 10px; 
                        padding: 8px 16px; 
                        background: #2e7d32; 
                        color: white; 
                        border: none; 
                        border-radius: 5px; 
                        cursor: pointer;
                        font-size: 12px;
                      " onmouseover="this.style.background='#1b5e20'" onmouseout="this.style.background='#2e7d32'">
                        Add to Cart
                      </button>
                    </div>
                  `).join('')}
                </div>
                
                <button class="carousel-prev" style="
                  position: absolute; 
                  left: 10px; 
                  top: 50%; 
                  transform: translateY(-50%); 
                  background: rgba(0,0,0,0.5); 
                  color: white; 
                  border: none; 
                  border-radius: 50%; 
                  width: 40px; 
                  height: 40px; 
                  cursor: pointer; 
                  font-size: 18px;
                  z-index: 10;
                " onclick="moveCarousel(this, -1)">‹</button>
                
                <button class="carousel-next" style="
                  position: absolute; 
                  right: 10px; 
                  top: 50%; 
                  transform: translateY(-50%); 
                  background: rgba(0,0,0,0.5); 
                  color: white; 
                  border: none; 
                  border-radius: 50%; 
                  width: 40px; 
                  height: 40px; 
                  cursor: pointer; 
                  font-size: 18px;
                  z-index: 10;
                " onclick="moveCarousel(this, 1)">›</button>
              </div>
            </div>
          `).join('')}
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; border-top: 2px solid #81c784;">
            <p style="margin: 0; color: #c8e6c9; font-style: italic;">Discover magical items to enhance your spiritual journey</p>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const container = document.getElementById('window-container');
  container.insertAdjacentHTML('beforeend', windowHTML);
  const win = document.getElementById(windowId);
  win.style.right = '-280px';
  win.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      win.style.right = '55px';
    });
  });
  currentWindow = win;
}

// Carousel functionality
function moveCarousel(button, direction) {
  const container = button.parentElement;
  const track = container.querySelector('.carousel-track');
  const items = track.children;
  const itemWidth = 215; // 200px + 15px margin
  
  let currentTransform = track.style.transform.match(/translateX\(([^)]+)\)/);
  let currentOffset = currentTransform ? parseInt(currentTransform[1]) : 0;
  
  const maxOffset = -(items.length - 1) * itemWidth;
  const newOffset = Math.max(maxOffset, Math.min(0, currentOffset + (direction * itemWidth)));
  
  track.style.transform = `translateX(${newOffset}px)`;
}
