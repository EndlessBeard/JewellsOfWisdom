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
  tarot: {
    createCard: (cardNumber) => createTarotCard(cardNumber),
    showInfo: (cardNumber) => showCardInfo(cardNumber),
    title: (cardNumber) => cardData[cardNumber]?.title || `Card ${cardNumber}`
  }
};

// Card layout configuration
const cardLayout = [
  { type: 'aboutUs' },
  { type: 'tarot', number: 1 },
  { type: 'tarot', number: 2 },
  { type: 'tarot', number: 3 },
  { type: 'tarot', number: 4 }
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

  cardLayout.forEach((cardConfig, i) => {
    const cardType = cardTypes[cardConfig.type];
    let card;
    
    if (cardConfig.type === 'aboutUs') {
      card = cardType.createCard();
      card.title = cardType.title;
    } else if (cardConfig.type === 'tarot') {
      card = cardType.createCard(cardConfig.number);
      card.title = cardType.title(cardConfig.number);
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
      } else if (cardConfig.type === 'tarot') {
        cardType.showInfo(cardConfig.number);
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
          <button class="close-btn" onclick="hideAllWindows()">×</button>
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
          <button class="close-btn" onclick="hideAllWindows()">×</button>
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
