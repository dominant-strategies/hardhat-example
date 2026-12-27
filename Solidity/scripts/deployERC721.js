const { deploy, run } = require('./quai')

run(() => deploy('TestERC721', require('../arguments/argumentERC721')))
