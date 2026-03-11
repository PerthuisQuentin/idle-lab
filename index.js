import {
  gameState,
  calculateXpPerMessage,
  calculateTotalAdditiveBonus,
  getAdditiveBonusCost,
  getMultiplicativeBonusCost,
  getAdditiveBonusProfitability,
  getMultiplicativeBonusProfitability,
  getAdditiveBonusIncomeGain,
  getMultiplicativeBonusIncomeGain,
  getNextAdditiveBonusValue,
  getTotalMultiplier,
  addMessage,
  addMessages,
  buyAdditiveBonus,
  buyMultiplicativeBonus,
} from './game.js';

// Éléments du DOM
const messageBtn = document.getElementById('message-btn');
const message100Btn = document.getElementById('message-100-btn');
const additiveBonusBtn = document.getElementById('additive-bonus-btn');
const multiplicativeBonusBtn = document.getElementById(
  'multiplicative-bonus-btn',
);

const messagesDisplay = document.getElementById('messages-count');
const xpDisplay = document.getElementById('xp-count');
const xpPerMessageDisplay = document.getElementById('xp-per-message');
const additiveBonusCountDisplay = document.getElementById(
  'additive-bonus-count',
);
const multiplicativeBonusCountDisplay = document.getElementById(
  'multiplicative-bonus-count',
);
const additiveCostDisplay = document.getElementById('additive-cost');
const multiplicativeCostDisplay = document.getElementById(
  'multiplicative-cost',
);
const additiveProfitDisplay = document.getElementById('additive-profit');
const multiplicativeProfitDisplay = document.getElementById(
  'multiplicative-profit',
);
const additiveBonusValueDisplay = document.getElementById(
  'additive-bonus-value',
);
const additiveTotalDisplay = document.getElementById('additive-total');
const multiplicativeTotalDisplay = document.getElementById(
  'multiplicative-total',
);
const additiveIncomeGainDisplay = document.getElementById(
  'additive-income-gain',
);
const multiplicativeIncomeGainDisplay = document.getElementById(
  'multiplicative-income-gain',
);

// Mise à jour de l'affichage
function updateDisplay() {
  messagesDisplay.textContent = gameState.messages;
  xpDisplay.textContent = Math.floor(gameState.xp);
  xpPerMessageDisplay.textContent = calculateXpPerMessage().toFixed(1);
  additiveBonusCountDisplay.textContent = gameState.additiveBonusCount;
  multiplicativeBonusCountDisplay.textContent =
    gameState.multiplicativeBonusCount;
  additiveCostDisplay.textContent = getAdditiveBonusCost();
  multiplicativeCostDisplay.textContent = getMultiplicativeBonusCost();
  additiveProfitDisplay.textContent = getAdditiveBonusProfitability();
  multiplicativeProfitDisplay.textContent =
    getMultiplicativeBonusProfitability();
  additiveBonusValueDisplay.textContent = '+' + getNextAdditiveBonusValue();
  additiveTotalDisplay.textContent = '+' + calculateTotalAdditiveBonus();
  multiplicativeTotalDisplay.textContent =
    '×' + getTotalMultiplier().toFixed(2);
  additiveIncomeGainDisplay.textContent =
    '+' + getAdditiveBonusIncomeGain().toFixed(1);
  multiplicativeIncomeGainDisplay.textContent =
    '+' + getMultiplicativeBonusIncomeGain().toFixed(1);

  // Mise en évidence du bonus le plus rentable
  const addProfit = getAdditiveBonusProfitability();
  const multProfit = getMultiplicativeBonusProfitability();
  if (addProfit < multProfit) {
    additiveProfitDisplay.style.color = '#4ade80';
    additiveProfitDisplay.style.fontWeight = 'bold';
    multiplicativeProfitDisplay.style.color = '';
    multiplicativeProfitDisplay.style.fontWeight = '';
  } else if (multProfit < addProfit) {
    multiplicativeProfitDisplay.style.color = '#4ade80';
    multiplicativeProfitDisplay.style.fontWeight = 'bold';
    additiveProfitDisplay.style.color = '';
    additiveProfitDisplay.style.fontWeight = '';
  } else {
    additiveProfitDisplay.style.color = '';
    additiveProfitDisplay.style.fontWeight = '';
    multiplicativeProfitDisplay.style.color = '';
    multiplicativeProfitDisplay.style.fontWeight = '';
  }

  // Mise à jour des états des boutons
  additiveBonusBtn.disabled = gameState.xp < getAdditiveBonusCost();
  multiplicativeBonusBtn.disabled = gameState.xp < getMultiplicativeBonusCost();
}

// Event listeners
messageBtn.addEventListener('click', () => {
  addMessage();
  updateDisplay();
});

message100Btn.addEventListener('click', () => {
  addMessages(100);
  updateDisplay();
});

additiveBonusBtn.addEventListener('click', () => {
  const result = buyAdditiveBonus();
  if (result.success) {
    updateDisplay();
  }
});

multiplicativeBonusBtn.addEventListener('click', () => {
  const result = buyMultiplicativeBonus();
  if (result.success) {
    updateDisplay();
  }
});

// Initialisation
updateDisplay();
