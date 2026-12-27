// Deploys Box behind a UUPS proxy. It needs no upgrades plugin.
const quais = require('quais')
const { deploy, getWallet, run } = require('./quai')

run(async () => {
  const implementation = await deploy('Box')
  const wallet = getWallet()
  const data = implementation.interface.encodeFunctionData('initialize', [wallet.address, 100])
  const proxy = await deploy('BoxProxy', [await implementation.getAddress(), data])

  const box = new quais.Contract(await proxy.getAddress(), implementation.interface, wallet)
  console.log(`Box value through the proxy: ${await box.retrieve()}`)
})
