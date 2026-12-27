const quais = require('quais')
const { run } = require('../../scripts/quai')

run(async () => {
  // Hosted nodes: do not add /cyprus1 to the URL. usePathing adds it for you.
  const http = new quais.JsonRpcProvider('https://orchard.rpc.quai.network', undefined, { usePathing: true })
  const ws = new quais.WebSocketProvider('wss://orchard.rpc.quai.network', undefined, { usePathing: true })

  // Local node: each zone has its own port, and Cyprus-1 uses 9200.
  // const local = new quais.JsonRpcProvider('http://localhost', undefined, { usePathing: false })

  console.log('Block number over HTTP:', await http.getBlockNumber(quais.Shard.Cyprus1))
  console.log('Block number over WebSocket:', await ws.getBlockNumber(quais.Shard.Cyprus1))
  console.log('Gas price:', (await http.getFeeData(quais.Zone.Cyprus1)).gasPrice)
})
