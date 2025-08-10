import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM roupas');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, tamanho, cor, marca, preco } = req.body;
  await connection.query(
    'INSERT INTO roupas (nome, tamanho, cor, marca, preco) VALUES (?, ?, ?, ?, ?)',
    [nome, tamanho, cor, marca, preco]
  );
  res.status(201).send('Roupa cadastrada');
});

export default router;
