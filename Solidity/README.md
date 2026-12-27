# Solidity example

See the [main README](../README.md) for the quick start and the network list.

## Commands

| Command | Result |
| --- | --- |
| `npm run compile` | Compiles the contracts |
| `npm test` | Runs the tests on the local Hardhat network |
| `npm run wallet` | Makes a Cyprus-1 key and saves it in `../.env` |
| `npm run check` | Checks the network, key, and balance on Orchard. Sends nothing. |
| `npm run deploy:erc20` | Deploys `TestERC20` to Orchard |
| `npm run deploy:erc721` | Deploys `TestERC721` to Orchard |
| `npm run deploy:proxy` | Deploys `Box` behind a UUPS proxy on Orchard |

Set the token arguments in `../.env`. To use a different network, run the script directly:

```shell
npx hardhat run scripts/deployERC20.js --network mainnet
```

To deploy your own contract, add it to `contracts/` and write a short script:

```js
const { deploy, run } = require('./quai')

run(() => deploy('MyContract', ['first argument', 2]))
```

## Verify a contract

Each deployment saves the contract metadata in `metadata/` and tries to upload it to IPFS.
To verify the contract on an explorer, use `metadata/<Contract>.input.json` as the Standard JSON input.
If the upload fails, the deployment continues, and you can use the saved file to verify the contract manually.
See the [verification guide](https://docs.qu.ai/guides/development/verifycontract).

## Upgradeable contracts

`Box` uses the UUPS proxy from OpenZeppelin. You do not need an upgrades plugin to deploy it.
Before you upgrade a real contract, compare the storage layout of the old and new versions.
