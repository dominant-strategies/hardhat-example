// Hardhat settings that the Solidity and SolidityX projects share.
const fs = require('fs')
const path = require('path')

const envFile = path.join(__dirname, '..', '.env')
if (fs.existsSync(envFile)) process.loadEnvFile(envFile)

const key = process.env.CYPRUS1_PK
const hasKey = /^0x[0-9a-fA-F]{64}$/.test(key ?? '') && !/^0x0+$/.test(key)
const accounts = hasKey ? [key] : []

module.exports = {
  networks: {
    orchard: { url: 'https://orchard.rpc.quai.network', chainId: 15000, accounts },
    mainnet: { url: 'https://rpc.quai.network', chainId: 9, accounts },
    local: { url: 'http://localhost', chainId: 1337, accounts },
    // Custom endpoint from .env. The default is Orchard.
    cyprus1: {
      url: process.env.RPC_URL || 'https://orchard.rpc.quai.network',
      chainId: Number(process.env.CHAIN_ID || 15000),
      accounts,
    },
  },
}
