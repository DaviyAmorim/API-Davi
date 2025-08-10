import { Router } from 'express';
import { connection } from '../conection.js';

const router = Router();

router.get('/', async (req, res) => {
  const [rows] = await connection.query('SELECT * FROM funcionarios');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { nome, cargo, salario, departamento } = req.body;
  await connection.query(
    'INSERT INTO funcionarios (nome, cargo, salario, departamento) VALUES (?, ?, ?, ?)',
    [nome, cargo, salario, departamento]
  );
  res.status(201).send('Funcionário cadastrado');
});

export default router;
