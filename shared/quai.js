// Deployment helpers for Quai Network. Each project passes its own quais and hre.
const fs = require('fs')
const path = require('path')

const IPFS_API = process.env.IPFS_API_URL || 'https://ipfs.qu.ai/api/v0'
const IPFS_TIMEOUT_MS = 15_000

module.exports = (quais, hre) => {
  const zone = quais.Zone.Cyprus1

  function getProvider() {
    const { name, config } = hre.network
    if (!config.url) throw new Error('Select a Quai network, for example: --network orchard')
    // quais adds the zone itself. A URL that already has /cyprus1 makes it wait forever.
    const url = config.url.replace(/\/cyprus1\/?$/, '').replace(/\/$/, '')
    // Hosted nodes use a path for each zone. Local nodes use a port for each zone.
    return new quais.JsonRpcProvider(url, undefined, { usePathing: name !== 'local' })
  }

  function getWallet(provider = getProvider()) {
    const key = hre.network.config.accounts?.[0]
    if (!key) throw new Error('CYPRUS1_PK is not set in .env. Run "npm run wallet" to make a key.')
    const wallet = new quais.Wallet(key, provider)
    if (!isUsable(wallet.address)) {
      throw new Error(
        `${wallet.address} is not a Quai address in Cyprus-1, the only active zone. Run "npm run wallet" to make a usable key.`,
      )
    }
    return wallet
  }

  /** True for a QUAI address in Cyprus-1. Only about 1 of 512 random keys gives one. */
  function isUsable(address) {
    return quais.getZoneForAddress(address) === zone && quais.isQuaiAddress(address)
  }

  /** Checks the network, key, and balance. Sends nothing. */
  async function preflight() {
    const provider = getProvider()
    const expected = BigInt(hre.network.config.chainId)
    const { chainId } = await provider.getNetwork()
    if (chainId !== expected) {
      throw new Error(`The node has chain ID ${chainId}, but ${hre.network.name} expects ${expected}.`)
    }
    const wallet = getWallet(provider)
    const balance = await provider.getBalance(wallet.address)
    return { provider, wallet, chainId, balance }
  }

  /** Reads the IPFS hash that the compiler wrote into the bytecode. */
  function metadataHash(bytecode, contractName) {
    const matches = [...bytecode.matchAll(/64697066735822(1220[0-9a-f]{64})/g)]
    if (matches.length === 0) {
      throw new Error(`${contractName} has no IPFS metadata hash. Set metadata.bytecodeHash to "ipfs".`)
    }
    return quais.encodeBase58('0x' + matches.at(-1)[1])
  }

  /** Returns the contract metadata and the Standard JSON input that explorers use to verify the source. */
  async function verificationData({ sourceName, contractName }) {
    const { input, output } = await hre.artifacts.getBuildInfo(`${sourceName}:${contractName}`)
    const { metadata } = output.contracts[sourceName][contractName]
    // Keep only the files that this contract uses.
    const names = Object.keys(JSON.parse(metadata).sources)
    const sources = Object.fromEntries(names.map((name) => [name, input.sources[name]]))
    return { metadata, input: { ...input, sources } }
  }

  /** Saves the verification files and tries to upload the metadata to IPFS. */
  async function publishMetadata(artifact, expectedHash) {
    const { metadata, input } = await verificationData(artifact)
    const directory = path.join(hre.config.paths.root, 'metadata')
    fs.mkdirSync(directory, { recursive: true })
    fs.writeFileSync(path.join(directory, `${artifact.contractName}.json`), metadata)
    fs.writeFileSync(path.join(directory, `${artifact.contractName}.input.json`), JSON.stringify(input, null, 2))
    console.log(`Verification file: metadata/${artifact.contractName}.input.json`)
    if (hre.network.name === 'local') return

    try {
      const body = new FormData()
      body.append('file', new Blob([metadata]))
      const response = await fetch(`${IPFS_API}/add?pin=true`, {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(IPFS_TIMEOUT_MS),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const { Hash } = await response.json()
      if (Hash !== expectedHash) throw new Error(`expected ${expectedHash}, got ${Hash}`)
      console.log(`Metadata uploaded: ${Hash}`)
    } catch (error) {
      console.warn(`Metadata upload to ${IPFS_API} failed (${error.message}).`)
      console.warn('The deployment continues.')
    }
  }

  async function deploy(contractName, args = []) {
    const { wallet, balance } = await preflight()
    if (balance === 0n) throw new Error(`${wallet.address} has no QUAI on ${hre.network.name}.`)

    const artifact = await hre.artifacts.readArtifact(contractName)
    const hash = metadataHash(artifact.deployedBytecode, contractName)
    await publishMetadata(artifact, hash)

    const factory = new quais.ContractFactory(artifact.abi, artifact.bytecode, wallet, hash)
    const contract = await factory.deploy(...args)
    console.log(`${contractName} transaction: ${contract.deploymentTransaction().hash}`)
    await contract.waitForDeployment()
    console.log(`${contractName} address: ${await contract.getAddress()}`)
    return contract
  }

  /** Runs a script and gives the correct exit code. */
  function run(main) {
    main().then(
      () => process.exit(0),
      (error) => {
        console.error(error.message)
        if (process.env.DEBUG) console.error(error)
        process.exit(1)
      },
    )
  }

  return { getProvider, getWallet, isUsable, preflight, metadataHash, verificationData, deploy, run }
}
