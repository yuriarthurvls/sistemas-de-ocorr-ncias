const express = require('express');
const exphbs = require('express-handlebars');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static('public'));

// Handlebars
app.engine('handlebars', exphbs.engine({
  defaultLayout: 'main',
  helpers: { eq: (a,b) => a === b }
}));
app.set('view engine','handlebars');

// Função pra ler o json
function getLista(){
  const file = path.join(__dirname, 'ocorrencias.json');
  if(!fs.existsSync(file)) return [];
  try{
    const data = fs.readFileSync(file,'utf8');
    return JSON.parse(data);
  }catch{ return [] }
}

// ROTAS DE LOGIN - TELA QUE VOCÊ MANDOU
app.get('/login', (req,res)=> {
  res.render('login', { layout: false });
});

app.get('/', (req,res)=> {
  res.redirect('/login');
});

// Cadastro
app.get('/nova-ocorrencia', (req,res)=> res.render('nova-ocorrencia'));

app.post('/nova-ocorrencia', (req,res)=>{
  const lista = getLista();
  const nova = {
    id: Date.now(),
    aluno: req.body.aluno,
    matricula: req.body.matricula,
    curso: req.body.curso,
    turma: req.body.turma,
    tipo: req.body.tipo,
    data: req.body.data || req.body.data_ocorrencia || new Date().toISOString().split('T')[0],
    grau: req.body.grau,
    descricao: req.body.descricao,
    encaminhar: req.body.encaminhar_para || req.body.encaminhar,
    status: 'Pendente'
  };
  lista.push(nova);
  fs.writeFileSync('ocorrencias.json', JSON.stringify(lista, null, 2));
  console.log('NOVA OCORRENCIA SALVA:', nova.aluno);
  res.redirect('/listagem-geral');
});

// Listagem
app.get('/listagem-geral', (req,res)=>{
  const lista = getLista();
  res.render('listagem-geral', { ocorrencias: lista });
});

// Dashboard corrigido - conta de verdade
app.get('/dashboard',(req,res)=>{
  const lista = getLista();
  const total = lista.length;
  const pendentes = lista.filter(o => o.status === 'Pendente').length;
  const resolvidas = total - pendentes;
  res.render('dashboard',{
    ocorrencias: lista,
    total,
    pendentes,
    resolvidas,
    recentes: lista.slice(-5).reverse()
  });
});

// Outras páginas
app.get('/alunos',(req,res)=>res.render('alunos', { ocorrencias: getLista() }));
app.get('/turmas',(req,res)=>res.render('turmas'));
app.get('/cursos',(req,res)=>res.render('cursos'));
app.get('/usuarios',(req,res)=>res.render('usuarios'));
app.get('/relatorios',(req,res)=>res.render('relatorios', { ocorrencias: getLista() }));
app.get('/configuracoes',(req,res)=>res.render('configuracoes'));

app.listen(PORT, ()=> console.log(`RODANDO EM http://localhost:${PORT}/login`));