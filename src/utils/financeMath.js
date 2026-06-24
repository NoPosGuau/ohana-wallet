// src/utils/financeMath.js

/**
 * Calcula el impacto de pagar solo el mínimo vs agregar un abono extra.
 * @param {number} balance - Deuda total actual en la tarjeta.
 * @param {number} interestRateAnual - Tasa de interés anual (ej: 60 para 60%).
 * @param {number} minPaymentPercent - Porcentaje del pago mínimo (ej: 5 para 5%).
 * @param {number} extraPayment - Dinero extra invertido además del mínimo.
 */
export const calculateWhatIf = (balance, interestRateAnual, minPaymentPercent, extraPayment = 0) => {
  const monthlyRate = (interestRateAnual / 100) / 12;
  let currentBalance = balance;
  let months = 0;
  let totalInterestPaid = 0;

  // Simulamos mes a mes hasta liquidar la deuda (o hasta 360 meses para evitar bucles infinitos)
  while (currentBalance > 0 && months < 360) {
    months++;
    // 1. Calcular interés del mes sobre el saldo pendiente
    const monthlyInterest = currentBalance * monthlyRate;
    totalInterestPaid += monthlyInterest;

    // 2. Calcular pago mínimo sugerido por el banco
    let minPayment = currentBalance * (minPaymentPercent / 100);
    if (minPayment < 10) minPayment = currentBalance; // Si es muy bajo, paga el resto

    // 3. Aplicar el pago total (Mínimo + Abono Extra)
    const totalPayment = minPayment + parseFloat(extraPayment);

    // 4. Actualizar el saldo de la deuda
    currentBalance = (currentBalance + monthlyInterest) - totalPayment;

    // Si el pago superó la deuda, terminamos
    if (currentBalance <= 0) break;
  }

  return {
    months,
    totalInterestPaid: Math.round(totalInterestPaid),
  };
};
// Agregar al final de src/utils/financeMath.js

/**
 * Calcula la cuota mensual fija (Sistema Francés)
 */
export const calculateMonthlyFee = (principal, annualRate, months) => {
  const monthlyRate = (annualRate / 100) / 12;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
};

/**
 * Simula el impacto de un abono extraordinario único a capital
 */
export const calculateLoanScenarios = (principal, annualRate, months, extraPayment) => {
  const monthlyRate = (annualRate / 100) / 12;
  const originalFee = calculateMonthlyFee(principal, annualRate, months);
  
  // --- ESCENARIO BASE (Sin abonos) ---
  let baseTotalInterest = 0;
  let tempPrincipal = principal;
  for (let i = 0; i < months; i++) {
    const interestPayment = tempPrincipal * monthlyRate;
    baseTotalInterest += interestPayment;
    tempPrincipal = (tempPrincipal + interestPayment) - originalFee;
  }

  // Supongamos que el abono extra se hace en el MES 1 para ver el impacto máximo inmediato
  const principalAfterExtra = principal - parseFloat(extraPayment || 0);

  // --- ESCENARIO 1: Reducir Cuota (Mismo tiempo, baja el pago mensual) ---
  const newReducedFee = calculateMonthlyFee(principalAfterExtra, annualRate, months);
  let reducedFeeInterest = 0;
  tempPrincipal = principalAfterExtra;
  for (let i = 0; i < months; i++) {
    const interestPayment = tempPrincipal * monthlyRate;
    reducedFeeInterest += interestPayment;
    tempPrincipal = (tempPrincipal + interestPayment) - newReducedFee;
  }

  // --- ESCENARIO 2: Reducir Tiempo (Misma cuota original, se acorta el plazo) ---
  let reducedTimeMonths = 0;
  let reducedTimeInterest = 0;
  tempPrincipal = principalAfterExtra;
  
  while (tempPrincipal > 0 && reducedTimeMonths < months) {
    reducedTimeMonths++;
    const interestPayment = tempPrincipal * monthlyRate;
    reducedTimeInterest += interestPayment;
    
    // Si lo que queda es menor que la cuota, pagamos el remanente
    if (tempPrincipal + interestPayment < originalFee) {
      tempPrincipal = 0;
    } else {
      tempPrincipal = (tempPrincipal + interestPayment) - originalFee;
    }
  }

  return {
    originalFee: Math.round(originalFee),
    baseTotalInterest: Math.round(baseTotalInterest),
    reducedFee: {
      newFee: Math.round(newReducedFee),
      totalInterest: Math.round(reducedFeeInterest),
      savings: Math.round(baseTotalInterest - reducedFeeInterest)
    },
    reducedTime: {
      newMonths: reducedTimeMonths,
      monthsSaved: months - reducedTimeMonths,
      totalInterest: Math.round(reducedTimeInterest),
      savings: Math.round(baseTotalInterest - reducedTimeInterest)
    }
  };
};