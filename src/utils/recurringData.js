// src/utils/recurringData.js

export const BILLS_DATA = [
  {
    id: '1',
    service: 'Netflix Premium',
    amount: 15,
    dueDate: '25', // Día 25 de cada mes
    category: 'Entretenimiento',
    suggestedCard: 'Ohana Cash Back Premium',
  },
  {
    id: '2',
    service: 'Plan de Internet Fijo',
    amount: 50,
    dueDate: '05', // Día 5 de cada mes
    category: 'Servicios',
    suggestedCard: 'Ohana Cash Back Premium',
  },
  {
    id: '3',
    service: 'Gimnasio Mensual',
    amount: 35,
    dueDate: '12', // Día 12 de cada mes
    category: 'Salud / Fitness',
    suggestedCard: 'Horizon Freedom Miles',
  }
];

/**
 * Lógica de Inteligencia de Flujo:
 * Evalúa si es seguro pagar el servicio con crédito basado en tu efectivo actual.
 */
export const evaluateRuleteoStatus = (billAmount, availableDebitCash) => {
  if (availableDebitCash >= billAmount) {
    return {
      status: 'safe',
      color: '#deff9a',
      message: 'Seguro. Tienes efectivo en débito para liquidar la tarjeta antes de que genere intereses.'
    };
  } else {
    return {
      status: 'danger',
      color: '#ff4d4d',
      message: '⚠️ ¡Alerta de riesgo! No uses la tarjeta si no tienes el efectivo real en débito para cubrirlo.'
    };
  }
};