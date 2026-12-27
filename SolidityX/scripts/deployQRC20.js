const { deploy, run } = require('./quai')

run(() => deploy('QRC20', require('../arguments/argumentQRC20')))
