module.exports = [
  process.env.ERC721_NAME || 'TestERC721',
  process.env.ERC721_SYMBOL || 'TE721',
  process.env.ERC721_BASE_URI || 'ipfs://METADATA_CID/',
  process.env.ERC721_MAX_TOKENS || '1000',
]
