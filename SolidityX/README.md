# SolidityX example

**Experimental.** Use this project only if your contract needs the `etx` or `isaddrinternal` opcodes.
See the [main README](../README.md) for the key setup and the network list.

`quai-hardhat-plugin` downloads the SolidityX compiler, checks its SHA-256 checksum, and runs it on macOS, Linux, and Windows.
SolidityX is based on Solidity 0.8.19, so other compiler versions do not work.

```shell
npm install
npm run compile
npm run wallet
npm run check
npm run deploy:qrc20
npm run deploy:qrc721
```

The contracts are examples. They have no audit.
