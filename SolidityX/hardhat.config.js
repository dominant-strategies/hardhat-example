require('quai-hardhat-plugin')
const { networks } = require('../shared/config')

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  networks,
  solidity: {
    // SolidityX is based on this Solidity version. Other versions do not work.
    version: '0.8.19',
    settings: {
      optimizer: { enabled: true, runs: 1000 },
      evmVersion: 'london',
      metadata: { bytecodeHash: 'ipfs', useLiteralContent: true },
    },
  },
}
