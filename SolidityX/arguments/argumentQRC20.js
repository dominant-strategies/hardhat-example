const { parseUnits } = require('quais')

// The supply in .env is in whole tokens.
module.exports = [
  process.env.QRC20_NAME || 'TestQRC20',
  process.env.QRC20_SYMBOL || 'TQ20',
  parseUnits(process.env.QRC20_INITIALSUPPLY || '1000000', 18),
]
