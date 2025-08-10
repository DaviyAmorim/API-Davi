import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM filmes');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { titulo, diretor, genero, ano_lancamento, duracao } = req.body;
  await connection.query(
    'INSERT INTO filmes (titulo, diretor, genero, ano_lancamento, duracao) VALUES (?, ?, ?, ?, ?)',
    [titulo, diretor, genero, ano_lancamento, duracao]
  );
  res.status(201).send('Filme cadastrado');
});

export default router;
