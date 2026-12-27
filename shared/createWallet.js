// Makes a Cyprus-1 key and saves it to .env. It never prints the key.
const fs = require('fs')
const path = require('path')

module.exports = (quais, { isUsable }) => {
  const root = path.join(__dirname, '..')
  const envFile = path.join(root, '.env')
  const line = /^CYPRUS1_PK=.*$/m

  const source = fs.existsSync(envFile) ? envFile : path.join(root, '.env.dist')
  const env = fs.readFileSync(source, 'utf8')
  const current = env.match(line)?.[0].match(/0x[0-9a-fA-F]{64}/)?.[0]
  if (current && !/^0x0+$/.test(current)) {
    throw new Error('.env already has a CYPRUS1_PK value. Remove it first if you want a new key.')
  }

  let key, address
  do {
    key = quais.hexlify(quais.randomBytes(32))
    address = quais.computeAddress(key)
  } while (!isUsable(address))

  const entry = `CYPRUS1_PK="${key}"`
  fs.writeFileSync(envFile, line.test(env) ? env.replace(line, entry) : `${env}\n${entry}\n`, { mode: 0o600 })
  fs.chmodSync(envFile, 0o600)
  return address
}
