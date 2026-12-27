# hardhat-example

Hardhat projects that compile, test, and deploy smart contracts on Quai Network.

| Project | Use it for |
| --- | --- |
| [`Solidity`](./Solidity/README.md) | **Start here.** Standard Solidity with OpenZeppelin contracts. |
| [`SolidityX`](./SolidityX/README.md) | Experimental. Contracts that use the Quai `etx` and `isaddrinternal` opcodes. |

Cyprus-1 is the only active zone, so most applications do not need SolidityX.

## Quick start

You need Node.js 20.12 or later.

```shell
git clone https://github.com/dominant-strategies/hardhat-example.git
cd hardhat-example/Solidity
npm install
npm test              # Runs locally. Needs no key.
npm run wallet        # Makes a Cyprus-1 key and saves it in .env.
npm run check         # Shows your address and Orchard balance.
npm run deploy:erc20  # Deploys to the Orchard testnet. Needs testnet QUAI.
```

## Differences from Ethereum

- **Addresses belong to a zone.** Only about 1 of 512 random keys gives a QUAI address in Cyprus-1. `npm run wallet` finds one for you.
- **Use the RPC URL without `/cyprus1`.** The `quais` SDK adds the zone path itself.
- **Each deployment needs an IPFS metadata hash.** The scripts read it from the compiled bytecode.
- **Use `quais`, not `ethers`, on Quai networks.** The local tests use `ethers` because they run on the Hardhat network.

## Networks

| Name | Chain ID | Notes |
| --- | --- | --- |
| `orchard` | 15000 | Testnet |
| `mainnet` | 9 | Uses real QUAI |
| `local` | 1337 | Your own node on `localhost` |
| `cyprus1` | From `.env` | Custom `RPC_URL` and `CHAIN_ID` |

## Compiler settings

Mainnet and Orchard support `PUSH0`, `MCOPY`, `TLOAD`, and `TSTORE`. They do not support the blob opcodes.
A local node rejects these new opcodes before block 3,490,000. For that reason, the projects use an older EVM target.

If you deploy only to Orchard and mainnet, you can set `evmVersion` to `cancun`.
