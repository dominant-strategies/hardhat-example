const quais = require('quais')
const { getProvider, run } = require('../../scripts/quai')

run(async () => {
  const provider = getProvider()
  // Unlike ethers, quais needs the shard as the first argument.
  const block = await provider.getBlock(quais.Shard.Cyprus1, 'latest')
  console.log('Latest block:', block.woHeader.number, block.hash)
  console.log('Protocol expansion number:', await provider.getProtocolExpansionNumber())
})
