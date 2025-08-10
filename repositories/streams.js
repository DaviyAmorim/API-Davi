import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM streams');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, preco_mensal, qualidade } = req.body;
  await connection.query(
    'INSERT INTO streams (nome, preco_mensal, qualidade) VALUES (?, ?, ?)',
    [nome, preco_mensal, qualidade]
  );
  res.status(201).send('Serviço de streaming cadastrado');
});

export default router;
