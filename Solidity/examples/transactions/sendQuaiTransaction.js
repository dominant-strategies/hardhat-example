// Usage: TO=0x00... npx hardhat run examples/transactions/sendQuaiTransaction.js --network orchard
const { parseQuai } = require('quais')
const { isUsable, preflight, run } = require('../../scripts/quai')

run(async () => {
  const { wallet } = await preflight()
  const to = process.env.TO || wallet.address
  if (!isUsable(to)) throw new Error(`${to} is not a QUAI address in Cyprus-1.`)
  const tx = await wallet.sendTransaction({ from: wallet.address, to, value: parseQuai('0.01') })
  console.log('Transaction:', tx.hash)
  console.log('Block:', (await tx.wait()).blockNumber)
})
