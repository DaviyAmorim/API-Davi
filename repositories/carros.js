import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM carros');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { modelo, marca, ano, preco } = req.body;
  await connection.query(
    'INSERT INTO carros (modelo, marca, ano, preco) VALUES (?, ?, ?, ?)',
    [modelo, marca, ano, preco]
  );
  res.status(201).send('Carro cadastrado');
});

export default router;
