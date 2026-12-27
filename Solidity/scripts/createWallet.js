const quai = require('./quai')

quai.run(async () => {
  const address = require('../../shared/createWallet')(require('quais'), quai)
  console.log(`New Cyprus-1 address: ${address}`)
  console.log('The private key is in .env. Do not commit or share that file.')
})
