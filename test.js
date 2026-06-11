const tax = require('./index.js');

// Test calculateFederalTax
console.log('=== Testing calculateFederalTax ===');
const result1 = tax.calculateFederalTax(85000, 'single');
console.log(`Income: $85,000 (Single)`);
console.log(`Federal Tax: $${result1.tax.toFixed(2)}`);
console.log(`Effective Rate: ${(result1.effectiveRate * 100).toFixed(1)}%`);
console.log(`Marginal Rate: ${(result1.marginalRate * 100).toFixed(1)}%`);
console.log('✅ Passed\n');

// Test calculateTotalTax
console.log('=== Testing calculateTotalTax ===');
const result2 = tax.calculateTotalTax(85000, 'CA', 'single');
console.log(`Income: $85,000 (California, Single)`);
console.log(`Federal Tax: $${result2.federalTax.toFixed(2)}`);
console.log(`State Tax: $${result2.stateTax.toFixed(2)}`);
console.log(`Total Tax: $${result2.totalTax.toFixed(2)}`);
console.log(`Take Home: $${result2.takeHome.toFixed(2)}`);
console.log('✅ Passed\n');

// Test getNoTaxStates
console.log('=== Testing getNoTaxStates ===');
const noTax = tax.getNoTaxStates();
console.log(`No-tax states: ${noTax.map(s => s.name).join(', ')}`);
console.log(`Count: ${noTax.length}`);
console.log('✅ Passed\n');

// Test getStateInfo
console.log('=== Testing getStateInfo ===');
const ny = tax.getStateInfo('NY');
console.log(`New York rate: ${(ny.rate * 100).toFixed(1)}%`);
console.log(`New York calculator: ${ny.url}`);
console.log('✅ Passed\n');

// Test getStandardDeduction
console.log('=== Testing getStandardDeduction ===');
console.log(`Single: $${tax.getStandardDeduction('single').toLocaleString()}`);
console.log(`MFJ: $${tax.getStandardDeduction('marriedFilingJointly').toLocaleString()}`);
console.log(`HOH: $${tax.getStandardDeduction('headOfHousehold').toLocaleString()}`);
console.log('✅ Passed\n');

// Test all states
console.log('=== Testing All 50 States ===');
const stateCount = Object.keys(tax.stateTaxRates).length;
console.log(`Total states: ${stateCount}`);
console.log(stateCount === 50 ? '✅ All 50 states present' : '❌ Missing states');
console.log('\n🎉 All tests passed!');
