// Configuration du jeu idle
const gameConfig = {
  baseXpPerMessage: 10,

  additiveBonus: {
    baseCost: 1000,
    costMultiplier: 1.2,
    xpBonus: 1,
  },

  multiplicativeBonus: {
    baseCost: 15000,
    costMultiplier: 1.25,
    multiplier: 1.15,
  },
};

// État du jeu
const gameState = {
  messages: 0,
  xp: 0,
  additiveBonusCount: 0,
  multiplicativeBonusCount: 0,
};

// Calcul du bonus additif total (tous les 10 niveaux, le bonus double: 1, 2, 4, 8...)
function calculateTotalAdditiveBonus() {
  const count = gameState.additiveBonusCount;
  const baseBonus = gameConfig.additiveBonus.xpBonus;
  const fullTiers = Math.floor(count / 10);
  const remaining = count % 10;

  // Chaque tier complet: 10 * baseBonus * 2^tier, somme géométrique
  const completeTiersBonus = 10 * baseBonus * (Math.pow(2, fullTiers) - 1);
  const partialTierBonus = remaining * baseBonus * Math.pow(2, fullTiers);

  return completeTiersBonus + partialTierBonus;
}

// Calcul du gain d'XP par message
function calculateXpPerMessage() {
  const baseXp = gameConfig.baseXpPerMessage;
  const additiveBonus = calculateTotalAdditiveBonus();
  const multiplicativeBonus = Math.pow(
    gameConfig.multiplicativeBonus.multiplier,
    gameState.multiplicativeBonusCount,
  );

  return (baseXp + additiveBonus) * multiplicativeBonus;
}

// Calcul du coût du bonus additif
function getAdditiveBonusCost() {
  return Math.floor(
    gameConfig.additiveBonus.baseCost *
      Math.pow(
        gameConfig.additiveBonus.costMultiplier,
        gameState.additiveBonusCount,
      ),
  );
}

// Calcul du coût du bonus multiplicatif
function getMultiplicativeBonusCost() {
  return Math.floor(
    gameConfig.multiplicativeBonus.baseCost *
      Math.pow(
        gameConfig.multiplicativeBonus.costMultiplier,
        gameState.multiplicativeBonusCount,
      ),
  );
}

// Valeur du prochain bonus additif (combien d'XP il ajoutera par message)
function getNextAdditiveBonusValue() {
  const nextCount = gameState.additiveBonusCount + 1;
  const baseBonus = gameConfig.additiveBonus.xpBonus;
  const tier = Math.floor((nextCount - 1) / 10);
  return baseBonus * Math.pow(2, tier);
}

// Multiplicateur total actuel
function getTotalMultiplier() {
  return Math.pow(
    gameConfig.multiplicativeBonus.multiplier,
    gameState.multiplicativeBonusCount,
  );
}

// Gain d'income par message pour le bonus additif
function getAdditiveBonusIncomeGain() {
  const currentXpPerMessage = calculateXpPerMessage();

  const nextCount = gameState.additiveBonusCount + 1;
  const baseBonus = gameConfig.additiveBonus.xpBonus;
  const fullTiers = Math.floor(nextCount / 10);
  const remaining = nextCount % 10;
  const nextTotalAdditiveBonus =
    10 * baseBonus * (Math.pow(2, fullTiers) - 1) +
    remaining * baseBonus * Math.pow(2, fullTiers);

  const multiplicativeBonus = getTotalMultiplier();
  const nextXpPerMessage =
    (gameConfig.baseXpPerMessage + nextTotalAdditiveBonus) *
    multiplicativeBonus;

  return nextXpPerMessage - currentXpPerMessage;
}

// Gain d'income par message pour le bonus multiplicatif
function getMultiplicativeBonusIncomeGain() {
  const currentXpPerMessage = calculateXpPerMessage();

  const nextMultiplicativeBonus = Math.pow(
    gameConfig.multiplicativeBonus.multiplier,
    gameState.multiplicativeBonusCount + 1,
  );
  const additiveBonus = calculateTotalAdditiveBonus();
  const nextXpPerMessage =
    (gameConfig.baseXpPerMessage + additiveBonus) * nextMultiplicativeBonus;

  return nextXpPerMessage - currentXpPerMessage;
}

// Calcul de rentabilité du bonus additif (messages requis pour rentabiliser)
function getAdditiveBonusProfitability() {
  const currentXpPerMessage = calculateXpPerMessage();

  // Simuler l'achat du prochain bonus additif
  const nextCount = gameState.additiveBonusCount + 1;
  const baseBonus = gameConfig.additiveBonus.xpBonus;
  const fullTiers = Math.floor(nextCount / 10);
  const remaining = nextCount % 10;
  const nextTotalAdditiveBonus =
    10 * baseBonus * (Math.pow(2, fullTiers) - 1) +
    remaining * baseBonus * Math.pow(2, fullTiers);

  const multiplicativeBonus = Math.pow(
    gameConfig.multiplicativeBonus.multiplier,
    gameState.multiplicativeBonusCount,
  );
  const nextXpPerMessage =
    (gameConfig.baseXpPerMessage + nextTotalAdditiveBonus) *
    multiplicativeBonus;

  const xpGainPerMessage = nextXpPerMessage - currentXpPerMessage;
  const cost = getAdditiveBonusCost();

  return Math.ceil(cost / xpGainPerMessage);
}

// Calcul de rentabilité du bonus multiplicatif (messages requis pour rentabiliser)
function getMultiplicativeBonusProfitability() {
  const currentXpPerMessage = calculateXpPerMessage();

  // Simuler l'achat du prochain bonus multiplicatif
  const nextMultiplicativeBonus = Math.pow(
    gameConfig.multiplicativeBonus.multiplier,
    gameState.multiplicativeBonusCount + 1,
  );
  const additiveBonus = calculateTotalAdditiveBonus();
  const nextXpPerMessage =
    (gameConfig.baseXpPerMessage + additiveBonus) * nextMultiplicativeBonus;

  const xpGainPerMessage = nextXpPerMessage - currentXpPerMessage;
  const cost = getMultiplicativeBonusCost();

  return Math.ceil(cost / xpGainPerMessage);
}

// Ajouter un message et gagner de l'XP
function addMessage() {
  gameState.messages++;
  gameState.xp += calculateXpPerMessage();
  return {
    messages: gameState.messages,
    xp: gameState.xp,
    xpGained: calculateXpPerMessage(),
  };
}

// Ajouter plusieurs messages (pour test rapide)
function addMessages(count) {
  for (let i = 0; i < count; i++) {
    gameState.messages++;
    gameState.xp += calculateXpPerMessage();
  }
  return {
    messages: gameState.messages,
    xp: gameState.xp,
  };
}

// Acheter un bonus additif
function buyAdditiveBonus() {
  const cost = getAdditiveBonusCost();
  if (gameState.xp >= cost) {
    gameState.xp -= cost;
    gameState.additiveBonusCount++;
    return { success: true, newXp: gameState.xp };
  }
  return { success: false, needed: cost - gameState.xp };
}

// Acheter un bonus multiplicatif
function buyMultiplicativeBonus() {
  const cost = getMultiplicativeBonusCost();
  if (gameState.xp >= cost) {
    gameState.xp -= cost;
    gameState.multiplicativeBonusCount++;
    return { success: true, newXp: gameState.xp };
  }
  return { success: false, needed: cost - gameState.xp };
}

export {
  gameConfig,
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
};
