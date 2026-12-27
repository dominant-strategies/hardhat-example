const quais = require('quais')
const { getProvider, run } = require('../../scripts/quai')

run(async () => {
  const provider = getProvider()
  const latest = await provider.getBlockNumber(quais.Shard.Cyprus1)
  const logs = await provider.getLogs({
    fromBlock: latest - 100,
    toBlock: latest,
    topics: [quais.id('Transfer(address,address,uint256)')],
    nodeLocation: [0, 0], // Cyprus-1
  })
  console.log(`Transfer logs in the last 100 blocks: ${logs.length}`)
})
