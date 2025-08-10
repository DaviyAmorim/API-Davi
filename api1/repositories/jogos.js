import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM jogos');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, genero, plataforma, ano_lancamento } = req.body;
  await connection.query(
    'INSERT INTO jogos (nome, genero, plataforma, ano_lancamento) VALUES (?, ?, ?, ?)',
    [nome, genero, plataforma, ano_lancamento]
  );
  res.status(201).send('Jogo cadastrado');
});

export default router;

