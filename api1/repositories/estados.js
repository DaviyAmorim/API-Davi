import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM estados');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, sigla } = req.body;
  await connection.query(
    'INSERT INTO estados (nome, sigla) VALUES (?, ?)',
    [nome, sigla]
  );
  res.status(201).send('Estado cadastrado');
});

export default router;
