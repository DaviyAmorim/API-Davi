import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM pizzas');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { sabor, tamanho, preco } = req.body;
  await connection.query(
    'INSERT INTO pizzas (sabor, tamanho, preco) VALUES (?, ?, ?)',
    [sabor, tamanho, preco]
  );
  res.status(201).send('Pizza cadastrada');
});

export default router;
