const connection = require('./db/connection')

connection.query(`ALTER TABLE ocorrencias ADD COLUMN grau VARCHAR(20)`, (err)=>{
  if(err) console.log('grau já existe ou erro:', err.message)
  else console.log('Coluna grau criada!')
})
connection.query(`ALTER TABLE ocorrencias ADD COLUMN curso VARCHAR(100)`, (err)=>{
  if(err) console.log('curso já existe ou erro:', err.message)
  else console.log('Coluna curso criada!')
})
connection.query(`ALTER TABLE ocorrencias ADD COLUMN anexo VARCHAR(200)`, (err)=>{
  if(err) console.log('anexo já existe ou erro:', err.message)
  else console.log('Coluna anexo criada!')

  console.log('PRONTO! Pode fechar e rodar node app.js')
  setTimeout(()=>process.exit(), 1000)
})