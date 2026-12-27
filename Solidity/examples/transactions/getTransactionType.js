const { getTxType } = require('quais')
const { run } = require('../../scripts/quai')

run(async () => {
  const quaiAddress = '0x002624Fa55DFf0ca53aF9166B4d44c16a294C4e0'
  console.log('QUAI to QUAI transaction type:', getTxType(quaiAddress, quaiAddress))
})
