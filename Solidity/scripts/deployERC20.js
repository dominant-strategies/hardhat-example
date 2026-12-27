const { deploy, run } = require('./quai')

run(() => deploy('TestERC20', require('../arguments/argumentERC20')))
