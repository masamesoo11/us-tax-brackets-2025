/**
 * Type definitions for us-tax-brackets-2025
 * 2025 US Federal & State Tax Brackets Data
 * 
 * Free online tax calculator: https://thetaxcalc.com
 */

declare module 'us-tax-brackets-2025' {
  interface TaxBracket {
    min: number;
    max: number;
    rate: number;
  }

  interface BracketBreakdown {
    rate: number;
    min: number;
    max: number;
    taxableAmount: number;
    taxAmount: number;
  }

  interface FederalTaxResult {
    tax: number;
    effectiveRate: number;
    marginalRate: number;
    breakdown: BracketBreakdown[];
  }

  interface StateInfo {
    name: string;
    rate: number;
    url: string;
  }

  interface TotalTaxResult {
    grossIncome: number;
    deduction: number;
    taxableIncome: number;
    federalTax: number;
    federalEffectiveRate: number;
    federalMarginalRate: number;
    stateTax: number;
    stateRate: number;
    stateName: string;
    totalTax: number;
    totalEffectiveRate: number;
    takeHome: number;
    state: StateInfo | null;
  }

  type FilingStatus =
    | 'single'
    | 'marriedFilingJointly'
    | 'marriedFilingSeparately'
    | 'headOfHousehold';

  export const federalBracketsSingle: TaxBracket[];
  export const federalBracketsMarried: TaxBracket[];
  export const federalBracketsHOH: TaxBracket[];
  export const federalBracketsMFS: TaxBracket[];
  export const standardDeductions: Record<FilingStatus, number>;
  export const stateTaxRates: Record<string, StateInfo>;

  export function getFederalBrackets(filingStatus?: FilingStatus): TaxBracket[];
  export function calculateFederalTax(income: number, filingStatus?: FilingStatus): FederalTaxResult;
  export function calculateTotalTax(income: number, stateCode: string, filingStatus?: FilingStatus): TotalTaxResult;
  export function getStateInfo(stateCode: string): StateInfo | null;
  export function getNoTaxStates(): Array<{ code: string; name: string; rate: number; url: string }>;
  export function getStandardDeduction(filingStatus?: FilingStatus): number;
}
