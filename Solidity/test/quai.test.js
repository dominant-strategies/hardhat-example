const { expect } = require('chai')
const quais = require('quais')
const hre = require('hardhat')
const tasks = require('hardhat/builtin-tasks/task-names')
const { isUsable, metadataHash, verificationData } = require('../scripts/quai')

describe('Quai helpers', () => {
  it('accepts only QUAI addresses in Cyprus-1', () => {
    expect(isUsable('0x002624Fa55DFf0ca53aF9166B4d44c16a294C4e0')).to.equal(true)
    expect(isUsable(quais.getAddress('0x00842624fa55dff0ca53af9166b4d44c16a294c4'))).to.equal(false) // Qi ledger
    expect(isUsable('0x03b1B2FcBAA6E4a3B44ac348B00ED0a68546D26b')).to.equal(false) // other zone
  })

  it('reads the IPFS hash of the contract metadata', async () => {
    const { deployedBytecode } = await hre.artifacts.readArtifact('TestERC20')
    expect(metadataHash(deployedBytecode, 'TestERC20')).to.match(/^Qm[1-9A-HJ-NP-Za-km-z]{44}$/)
    expect(() => metadataHash('0x00', 'Empty')).to.throw('no IPFS metadata hash')
  })

  it('makes a verification file that compiles to the same bytecode', async () => {
    const { solcVersion } = await hre.artifacts.getBuildInfo('contracts/ERC20.sol:TestERC20')
    const build = await hre.run(tasks.TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD, { quiet: true, solcVersion })
    const compile = (input) =>
      build.isSolcJs
        ? hre.run(tasks.TASK_COMPILE_SOLIDITY_RUN_SOLCJS, { input, solcJsPath: build.compilerPath })
        : hre.run(tasks.TASK_COMPILE_SOLIDITY_RUN_SOLC, { input, solcPath: build.compilerPath, solcVersion })

    for (const name of ['TestERC20', 'TestERC721', 'Box']) {
      const artifact = await hre.artifacts.readArtifact(name)
      const { input } = await verificationData(artifact)
      const { contracts } = await compile(input)
      expect('0x' + contracts[artifact.sourceName][name].evm.bytecode.object).to.equal(artifact.bytecode)
    }
  })
})
