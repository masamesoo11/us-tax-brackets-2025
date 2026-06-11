/**
 * US Tax Brackets 2025
 * Accurate federal and state tax bracket data for the United States
 * 
 * Free online tax calculator: https://thetaxcalc.com
 * Calculate your federal & state taxes instantly for all 50 states
 */

// ============================================================
// 2025 Federal Tax Brackets (Single)
// ============================================================
const federalBracketsSingle = [
  { min: 0, max: 11925, rate: 0.10 },
  { min: 11925, max: 48475, rate: 0.12 },
  { min: 48475, max: 103350, rate: 0.22 },
  { min: 103350, max: 197300, rate: 0.24 },
  { min: 197300, max: 250525, rate: 0.32 },
  { min: 250525, max: 626350, rate: 0.35 },
  { min: 626350, max: Infinity, rate: 0.37 },
];

// ============================================================
// 2025 Federal Tax Brackets (Married Filing Jointly)
// ============================================================
const federalBracketsMarried = [
  { min: 0, max: 23850, rate: 0.10 },
  { min: 23850, max: 96950, rate: 0.12 },
  { min: 96950, max: 206700, rate: 0.22 },
  { min: 206700, max: 394600, rate: 0.24 },
  { min: 394600, max: 501050, rate: 0.32 },
  { min: 501050, max: 751600, rate: 0.35 },
  { min: 751600, max: Infinity, rate: 0.37 },
];

// ============================================================
// 2025 Federal Tax Brackets (Head of Household)
// ============================================================
const federalBracketsHOH = [
  { min: 0, max: 17000, rate: 0.10 },
  { min: 17000, max: 64850, rate: 0.12 },
  { min: 64850, max: 103350, rate: 0.22 },
  { min: 103350, max: 197300, rate: 0.24 },
  { min: 197300, max: 250500, rate: 0.32 },
  { min: 250500, max: 626350, rate: 0.35 },
  { min: 626350, max: Infinity, rate: 0.37 },
];

// ============================================================
// 2025 Federal Tax Brackets (Married Filing Separately)
// ============================================================
const federalBracketsMFS = [
  { min: 0, max: 11925, rate: 0.10 },
  { min: 11925, max: 48475, rate: 0.12 },
  { min: 48475, max: 103350, rate: 0.22 },
  { min: 103350, max: 197300, rate: 0.24 },
  { min: 197300, max: 250525, rate: 0.32 },
  { min: 250525, max: 375800, rate: 0.35 },
  { min: 375800, max: Infinity, rate: 0.37 },
];

// ============================================================
// 2025 Standard Deductions
// ============================================================
const standardDeductions = {
  single: 15000,
  marriedFilingJointly: 30000,
  marriedFilingSeparately: 15000,
  headOfHousehold: 22500,
};

// ============================================================
// 2025 State Tax Rates (Top Marginal Rate)
// ============================================================
const stateTaxRates = {
  AL: { name: 'Alabama', rate: 0.05, url: 'https://thetaxcalc.com/alabama' },
  AK: { name: 'Alaska', rate: 0, url: 'https://thetaxcalc.com/alaska' },
  AZ: { name: 'Arizona', rate: 0.025, url: 'https://thetaxcalc.com/arizona' },
  AR: { name: 'Arkansas', rate: 0.044, url: 'https://thetaxcalc.com/arkansas' },
  CA: { name: 'California', rate: 0.133, url: 'https://thetaxcalc.com/california' },
  CO: { name: 'Colorado', rate: 0.044, url: 'https://thetaxcalc.com/colorado' },
  CT: { name: 'Connecticut', rate: 0.0699, url: 'https://thetaxcalc.com/connecticut' },
  DE: { name: 'Delaware', rate: 0.066, url: 'https://thetaxcalc.com/delaware' },
  FL: { name: 'Florida', rate: 0, url: 'https://thetaxcalc.com/florida' },
  GA: { name: 'Georgia', rate: 0.0549, url: 'https://thetaxcalc.com/georgia' },
  HI: { name: 'Hawaii', rate: 0.11, url: 'https://thetaxcalc.com/hawaii' },
  ID: { name: 'Idaho', rate: 0.058, url: 'https://thetaxcalc.com/idaho' },
  IL: { name: 'Illinois', rate: 0.0495, url: 'https://thetaxcalc.com/illinois' },
  IN: { name: 'Indiana', rate: 0.0305, url: 'https://thetaxcalc.com/indiana' },
  IA: { name: 'Iowa', rate: 0.057, url: 'https://thetaxcalc.com/iowa' },
  KS: { name: 'Kansas', rate: 0.057, url: 'https://thetaxcalc.com/kansas' },
  KY: { name: 'Kentucky', rate: 0.04, url: 'https://thetaxcalc.com/kentucky' },
  LA: { name: 'Louisiana', rate: 0.0425, url: 'https://thetaxcalc.com/louisiana' },
  ME: { name: 'Maine', rate: 0.0715, url: 'https://thetaxcalc.com/maine' },
  MD: { name: 'Maryland', rate: 0.0575, url: 'https://thetaxcalc.com/maryland' },
  MA: { name: 'Massachusetts', rate: 0.05, url: 'https://thetaxcalc.com/massachusetts' },
  MI: { name: 'Michigan', rate: 0.0425, url: 'https://thetaxcalc.com/michigan' },
  MN: { name: 'Minnesota', rate: 0.0985, url: 'https://thetaxcalc.com/minnesota' },
  MS: { name: 'Mississippi', rate: 0.05, url: 'https://thetaxcalc.com/mississippi' },
  MO: { name: 'Missouri', rate: 0.048, url: 'https://thetaxcalc.com/missouri' },
  MT: { name: 'Montana', rate: 0.059, url: 'https://thetaxcalc.com/montana' },
  NE: { name: 'Nebraska', rate: 0.0664, url: 'https://thetaxcalc.com/nebraska' },
  NV: { name: 'Nevada', rate: 0, url: 'https://thetaxcalc.com/nevada' },
  NH: { name: 'New Hampshire', rate: 0, url: 'https://thetaxcalc.com/new-hampshire' },
  NJ: { name: 'New Jersey', rate: 0.1075, url: 'https://thetaxcalc.com/new-jersey' },
  NM: { name: 'New Mexico', rate: 0.059, url: 'https://thetaxcalc.com/new-mexico' },
  NY: { name: 'New York', rate: 0.109, url: 'https://thetaxcalc.com/new-york' },
  NC: { name: 'North Carolina', rate: 0.045, url: 'https://thetaxcalc.com/north-carolina' },
  ND: { name: 'North Dakota', rate: 0.025, url: 'https://thetaxcalc.com/north-dakota' },
  OH: { name: 'Ohio', rate: 0.04, url: 'https://thetaxcalc.com/ohio' },
  OK: { name: 'Oklahoma', rate: 0.0475, url: 'https://thetaxcalc.com/oklahoma' },
  OR: { name: 'Oregon', rate: 0.099, url: 'https://thetaxcalc.com/oregon' },
  PA: { name: 'Pennsylvania', rate: 0.0307, url: 'https://thetaxcalc.com/pennsylvania' },
  RI: { name: 'Rhode Island', rate: 0.0599, url: 'https://thetaxcalc.com/rhode-island' },
  SC: { name: 'South Carolina', rate: 0.064, url: 'https://thetaxcalc.com/south-carolina' },
  SD: { name: 'South Dakota', rate: 0, url: 'https://thetaxcalc.com/south-dakota' },
  TN: { name: 'Tennessee', rate: 0, url: 'https://thetaxcalc.com/tennessee' },
  TX: { name: 'Texas', rate: 0, url: 'https://thetaxcalc.com/texas' },
  UT: { name: 'Utah', rate: 0.0465, url: 'https://thetaxcalc.com/utah' },
  VT: { name: 'Vermont', rate: 0.0875, url: 'https://thetaxcalc.com/vermont' },
  VA: { name: 'Virginia', rate: 0.0575, url: 'https://thetaxcalc.com/virginia' },
  WA: { name: 'Washington', rate: 0, url: 'https://thetaxcalc.com/washington' },
  WV: { name: 'West Virginia', rate: 0.055, url: 'https://thetaxcalc.com/west-virginia' },
  WI: { name: 'Wisconsin', rate: 0.0765, url: 'https://thetaxcalc.com/wisconsin' },
  WY: { name: 'Wyoming', rate: 0, url: 'https://thetaxcalc.com/wyoming' },
};

// ============================================================
// Tax Calculator Functions
// ============================================================

/**
 * Get federal tax brackets based on filing status
 * @param {'single'|'marriedFilingJointly'|'marriedFilingSeparately'|'headOfHousehold'} filingStatus
 * @returns {Array} Tax brackets for the specified filing status
 */
function getFederalBrackets(filingStatus = 'single') {
  const bracketsMap = {
    single: federalBracketsSingle,
    marriedFilingJointly: federalBracketsMarried,
    marriedFilingSeparately: federalBracketsMFS,
    headOfHousehold: federalBracketsHOH,
  };
  return bracketsMap[filingStatus] || federalBracketsSingle;
}

/**
 * Calculate federal tax based on income and filing status
 * @param {number} income - Annual taxable income
 * @param {'single'|'marriedFilingJointly'|'marriedFilingSeparately'|'headOfHousehold'} filingStatus
 * @returns {{ tax: number, effectiveRate: number, marginalRate: number, brackets: Array }}
 */
function calculateFederalTax(income, filingStatus = 'single') {
  const brackets = getFederalBrackets(filingStatus);
  let tax = 0;
  let remainingIncome = income;
  let marginalRate = 0;
  const breakdown = [];

  for (const bracket of brackets) {
    if (remainingIncome <= 0) break;

    const taxableInBracket = Math.min(
      remainingIncome,
      bracket.max === Infinity ? remainingIncome : bracket.max - bracket.min
    );

    const taxInBracket = taxableInBracket * bracket.rate;
    tax += taxInBracket;
    remainingIncome -= taxableInBracket;
    marginalRate = bracket.rate;

    breakdown.push({
      rate: bracket.rate,
      min: bracket.min,
      max: bracket.max,
      taxableAmount: taxableInBracket,
      taxAmount: taxInBracket,
    });
  }

  const effectiveRate = income > 0 ? tax / income : 0;

  return { tax, effectiveRate, marginalRate, breakdown };
}

/**
 * Calculate total tax (federal + state)
 * @param {number} income - Annual gross income
 * @param {string} stateCode - Two-letter state code (e.g., 'CA', 'NY')
 * @param {'single'|'marriedFilingJointly'|'marriedFilingSeparately'|'headOfHousehold'} filingStatus
 * @returns {{ federalTax: number, stateTax: number, totalTax: number, takeHome: number, state: object }}
 */
function calculateTotalTax(income, stateCode, filingStatus = 'single') {
  const deduction = standardDeductions[filingStatus] || standardDeductions.single;
  const taxableIncome = Math.max(0, income - deduction);

  const federal = calculateFederalTax(taxableIncome, filingStatus);
  const state = stateTaxRates[stateCode.toUpperCase()];
  const stateTax = state ? taxableIncome * state.rate : 0;
  const totalTax = federal.tax + stateTax;

  return {
    grossIncome: income,
    deduction,
    taxableIncome,
    federalTax: federal.tax,
    federalEffectiveRate: federal.effectiveRate,
    federalMarginalRate: federal.marginalRate,
    stateTax,
    stateRate: state ? state.rate : 0,
    stateName: state ? state.name : 'Unknown',
    totalTax,
    totalEffectiveRate: income > 0 ? totalTax / income : 0,
    takeHome: income - totalTax,
    state: state || null,
  };
}

/**
 * Get state tax information
 * @param {string} stateCode - Two-letter state code
 * @returns {object|null} State tax info
 */
function getStateInfo(stateCode) {
  return stateTaxRates[stateCode.toUpperCase()] || null;
}

/**
 * Get all states with no income tax
 * @returns {Array} Array of state objects with no income tax
 */
function getNoTaxStates() {
  return Object.entries(stateTaxRates)
    .filter(([, data]) => data.rate === 0)
    .map(([code, data]) => ({ code, ...data }));
}

/**
 * Get the standard deduction for a filing status
 * @param {'single'|'marriedFilingJointly'|'marriedFilingSeparately'|'headOfHousehold'} filingStatus
 * @returns {number} Standard deduction amount
 */
function getStandardDeduction(filingStatus = 'single') {
  return standardDeductions[filingStatus] || standardDeductions.single;
}

// ============================================================
// Exports
// ============================================================
module.exports = {
  // Data
  federalBracketsSingle,
  federalBracketsMarried,
  federalBracketsHOH,
  federalBracketsMFS,
  standardDeductions,
  stateTaxRates,

  // Functions
  getFederalBrackets,
  calculateFederalTax,
  calculateTotalTax,
  getStateInfo,
  getNoTaxStates,
  getStandardDeduction,
};
