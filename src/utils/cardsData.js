// src/utils/cardsData.js

export const AVAILABLE_CARDS = [
  {
    id: '1',
    name: 'Ohana Cash Back Premium',
    bank: 'Banco Neo',
    minIncome: 1500,
    minScore: 650,
    perks: ['5% Cashback Supermercados', 'Sin Anualidad', 'Seguro de Viajes'],
    category: 'Ahorro / Diario',
    color: '#deff9a'
  },
  {
    id: '2',
    name: 'Horizon Freedom Miles',
    bank: 'Global Bank',
    minIncome: 3000,
    minScore: 700,
    perks: ['2x Millas en Vuelos', 'Acceso a Lounges VIP', 'Bono de Bienvenida'],
    category: 'Viajes / Premium',
    color: '#0ea5e9'
  },
  {
    id: '3',
    name: 'Inicios Crédito Seguro',
    bank: 'Banco del Pueblo',
    minIncome: 500,
    minScore: 500,
    perks: ['Aprobación 100% Garantizada', 'Reporta a Buró', 'Sin Historial'],
    category: 'Construir Crédito',
    color: '#a855f7'
  }
];

/**
 * Lógica del motor: Calcula el porcentaje de compatibilidad (Match)
 */
export const calculateMatchPercentage = (userIncome, userScore, card) => {
  if (userIncome < card.minIncome * 0.7 || userScore < card.minScore - 50) {
    return 10; // Compatibilidad muy baja si está lejos de los requisitos fijos
  }

  let scoreWeight = (userScore / card.minScore) * 50;
  let incomeWeight = (userIncome / card.minIncome) * 50;

  let total = scoreWeight + incomeWeight;
  if (total > 100) total = 100; // Capar al 100%
  
  return Math.round(total);
};