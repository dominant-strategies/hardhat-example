const { parseUnits } = require('quais')

// The supply in .env is in whole tokens.
module.exports = [
  process.env.ERC20_NAME || 'TestERC20',
  process.env.ERC20_SYMBOL || 'TE20',
  parseUnits(process.env.ERC20_INITIALSUPPLY || '1000000', 18),
]
