const { expect } = require('chai')
const { ethers } = require('hardhat')

// These tests use the local Hardhat network, so they need no key and no QUAI.
async function expectRevert(promise, name) {
  const error = await promise.then(
    () => undefined,
    (reason) => reason,
  )
  expect(error, 'the call must fail').to.be.an('error')
  expect(error.message).to.include(name)
}

describe('TestERC20', () => {
  it('gives the full supply to the deployer', async () => {
    const [owner] = await ethers.getSigners()
    const token = await ethers.deployContract('TestERC20', ['Test', 'TST', 1000n])
    expect(await token.balanceOf(owner.address)).to.equal(1000n)
    expect(await token.totalSupply()).to.equal(1000n)
  })

  it('accepts a signed permit', async () => {
    const [owner, spender] = await ethers.getSigners()
    const token = await ethers.deployContract('TestERC20', ['Test', 'TST', 1000n])
    const { chainId } = await ethers.provider.getNetwork()
    const domain = { name: 'Test', version: '1', chainId, verifyingContract: await token.getAddress() }
    const types = {
      Permit: ['address owner', 'address spender', 'uint256 value', 'uint256 nonce', 'uint256 deadline'].map((field) => {
        const [type, name] = field.split(' ')
        return { type, name }
      }),
    }
    const deadline = ethers.MaxUint256
    const message = { owner: owner.address, spender: spender.address, value: 50n, nonce: 0n, deadline }
    const { v, r, s } = ethers.Signature.from(await owner.signTypedData(domain, types, message))
    await token.connect(spender).permit(owner.address, spender.address, 50n, deadline, v, r, s)
    expect(await token.allowance(owner.address, spender.address)).to.equal(50n)
  })
})

describe('TestERC721', () => {
  it('mints exactly maxTokens tokens', async () => {
    const [owner] = await ethers.getSigners()
    const nft = await ethers.deployContract('TestERC721', ['Test', 'TST', 'ipfs://cid/', 2])
    await nft.mint(owner.address)
    await nft.mint(owner.address)
    expect(await nft.tokenURI(2)).to.equal('ipfs://cid/2.json')
    await expectRevert(nft.mint(owner.address), 'MaxTokensReached')
  })

  it('lets only the owner mint', async () => {
    const [, other] = await ethers.getSigners()
    const nft = await ethers.deployContract('TestERC721', ['Test', 'TST', 'ipfs://cid/', 2])
    await expectRevert(nft.connect(other).mint(other.address), 'OwnableUnauthorizedAccount')
  })
})

describe('Box behind a UUPS proxy', () => {
  async function deployBox() {
    const [owner, other] = await ethers.getSigners()
    const implementation = await ethers.deployContract('Box')
    const data = implementation.interface.encodeFunctionData('initialize', [owner.address, 100])
    const proxy = await ethers.deployContract('BoxProxy', [await implementation.getAddress(), data])
    return { owner, other, implementation, box: await ethers.getContractAt('Box', await proxy.getAddress()) }
  }

  it('initializes one time only', async () => {
    const { owner, implementation, box } = await deployBox()
    expect(await box.retrieve()).to.equal(100n)
    await expectRevert(box.initialize(owner.address, 1), 'InvalidInitialization')
    await expectRevert(implementation.initialize(owner.address, 1), 'InvalidInitialization')
  })

  it('keeps its value after an upgrade by the owner', async () => {
    const { other, box } = await deployBox()
    const next = await (await ethers.deployContract('Box')).getAddress()
    await expectRevert(box.connect(other).upgradeToAndCall(next, '0x'), 'NotOwner')
    await box.upgradeToAndCall(next, '0x')
    expect(await box.retrieve()).to.equal(100n)
  })
})
