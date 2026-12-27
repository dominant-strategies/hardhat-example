const { deploy, run } = require('./quai')

run(() => deploy('QRC721', require('../arguments/argumentQRC721')))
