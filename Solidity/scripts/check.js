// Checks the network, key, and balance. Sends nothing.
const { formatQuai } = require('quais')
const { preflight, run } = require('./quai')

run(async () => {
  const { wallet, chainId, balance } = await preflight()
  console.log(`Chain ID: ${chainId}`)
  console.log(`Address:  ${wallet.address}`)
  console.log(`Balance:  ${formatQuai(balance)} QUAI`)
})
