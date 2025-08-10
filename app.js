import express from 'express';
import jogos from './repositories/jogos.js';
import filmes from './repositories/filmes.js';
import streams from './repositories/streams.js';
import estados from './repositories/estados.js';
import esportes from './repositories/esportes.js';
import desenhos from './repositories/desenhos.js';
import roupas from './repositories/roupas.js';
import pizzas from './repositories/pizzas.js';
import funcionarios from './repositories/funcionarios.js';
import carros from './repositories/carros.js';

const app = express();
app.use(express.json());

app.use('/jogos', jogos);
app.use('/filmes', filmes);
app.use('/streams', streams);
app.use('/estados', estados);
app.use('/esportes', esportes);
app.use('/desenhos', desenhos);
app.use('/roupas', roupas);
app.use('/pizzas', pizzas);
app.use('/funcionarios', funcionarios);
app.use('/carros', carros);

app.listen(3306, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
