// Usage: CONTRACT_ADDRESS=0x00... npx hardhat run examples/providers/queryEvent.js --network orchard
const quais = require('quais')
const { getProvider, run } = require('../../scripts/quai')

run(async () => {
  if (!process.env.CONTRACT_ADDRESS) throw new Error('Set CONTRACT_ADDRESS to an ERC20 contract.')
  const abi = ['event Transfer(address indexed from, address indexed to, uint256 amount)']
  const contract = new quais.Contract(process.env.CONTRACT_ADDRESS, abi, getProvider())
  const events = await contract.queryFilter(contract.filters.Transfer, -1000)
  console.log(`Transfers in the last 1,000 blocks: ${events.length}`)
  for (const { args, transactionHash } of events) console.log(transactionHash, args.from, args.to, args.amount)
})
