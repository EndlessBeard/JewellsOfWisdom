import './style.css'

// Create temporary graphics using Canvas
function createTarotCard(cardNumber) {
  const canvas = document.createElement('canvas');
  canvas.width = 60;
  canvas.height = 100;
  canvas.className = 'tarot-card';
  canvas.dataset.cardNumber = cardNumber;
  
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
    </div>
  </div>
`;

// Position cards around the top half of the circle
function positionCards() {
  const container = document.getElementById('cards-container');
  const logoContainer = document.getElementById('logo-container');
  
  // Add the circular logo
  const logo = createCircularLogo();
  logoContainer.appendChild(logo);
  
  // Create and position 5 tarot cards around the top half
  const cards = [];
  const radius = 140; // Increased distance from center for wider spread
  
  // Get actual container dimensions and calculate center
  const containerRect = container.getBoundingClientRect();
  const centerX = containerRect.width / 2; // Dynamic center X
  const centerY = 200; // Moved down from 180 to bring cards slightly lower
  
  for (let i = 0; i < 5; i++) {
    const card = createTarotCard(i + 1);
    
    // Calculate angle for each card (from 180° to 0°, arching over the top)
    // Start at 180° (9 o'clock) and move to 0° (3 o'clock)
    const angle = Math.PI -   (i * Math.PI/4); // 180°, 135°, 90°, 45°, 0°
    
    // Calculate position relative to container center
    let adjustedRadius = radius;
    let adjustedY = centerY;
    
    // Adjust positioning for cards 2 and 4 (indices 1 and 3)
    if (i === 1 || i === 3) {
      adjustedRadius = radius - 5; // Move closer to center
      adjustedY = centerY - 20; // Move slightly higher
    }
    
    const x = centerX + Math.cos(angle) * adjustedRadius - 30; // -30 to center the card (half card width)
    const y = adjustedY - Math.sin(angle) * adjustedRadius - 50; // -50 to center the card (half card height)
    
    // Position the card
    card.style.position = 'absolute';
    card.style.left = x + 'px';
    card.style.top = y + 'px';
    
    // Keep cards vertically oriented (no rotation)
    card.style.transform = 'rotate(0deg)';
    
    container.appendChild(card);
    cards.push(card);
  }
  
  return cards;
}

// Initialize the layout
const cards = positionCards();

// Add click handlers for cards
cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    console.log(`Tarot card ${index + 1} clicked`);
    // Add card selection logic here
  });
});
