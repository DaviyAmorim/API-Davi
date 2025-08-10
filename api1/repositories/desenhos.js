import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM desenhos');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, criador, genero } = req.body;
  await connection.query(
    'INSERT INTO desenhos (nome, criador, genero) VALUES (?, ?, ?)',
    [nome, criador, genero]
  );
  res.status(201).send('Desenho cadastrado');
});

export default router;
