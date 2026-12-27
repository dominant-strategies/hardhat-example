// Signs a transaction and recovers the signer. Sends nothing.
const quais = require('quais')
const { getWallet, run } = require('../../scripts/quai')

run(async () => {
  const wallet = getWallet()
  const raw = await wallet.signTransaction({ from: wallet.address, to: wallet.address, value: quais.parseQuai('0.01') })
  const signed = quais.QuaiTransaction.from(raw)
  const signer = quais.recoverAddress(signed.digest, signed.signature)
  console.log(signer === wallet.address ? 'The signature is valid.' : 'The signature is not valid.')
})
