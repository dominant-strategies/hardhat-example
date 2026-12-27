require('@nomicfoundation/hardhat-ethers')
const { networks } = require('../shared/config')

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  networks,
  solidity: {
    version: '0.8.26',
    settings: {
      optimizer: { enabled: true, runs: 1000 },
      // Mainnet and Orchard also run "cancun" code. A local node rejects its new
      // opcodes before block 3,490,000, so "paris" is the setting that works everywhere.
      evmVersion: 'paris',
      // Quai deployments must include an IPFS metadata hash.
      metadata: { bytecodeHash: 'ipfs', useLiteralContent: true },
    },
  },
}
