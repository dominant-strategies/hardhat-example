// Usage: ADDRESS=0x00... npx hardhat run examples/providers/getAddressData.js --network orchard
const { formatQuai } = require('quais')
const { getProvider, getWallet, run } = require('../../scripts/quai')

run(async () => {
  const provider = getProvider()
  const address = process.env.ADDRESS || getWallet(provider).address
  console.log('Address:', address)
  console.log('Balance:', formatQuai(await provider.getBalance(address)), 'QUAI')
  console.log('Nonce:', await provider.getTransactionCount(address))
  console.log('Is a contract:', (await provider.getCode(address)) !== '0x')
  console.log('Storage slot 0:', await provider.getStorage(address, 0))
})
