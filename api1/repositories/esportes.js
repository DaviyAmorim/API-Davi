import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM esportes');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, origem } = req.body;
  await connection.query(
    'INSERT INTO esportes (nome, origem) VALUES (?, ?)',
    [nome, origem]
  );
  res.status(201).send('Esporte cadastrado');
});

export default router;
