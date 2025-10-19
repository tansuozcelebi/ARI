import { Router } from 'express';
import pool from '../db/pool.js';

type ExpenseRow = {
  id: number;
  description: string;
  category: string;
  amount: number;
  incurred_at: string;
};

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const [rows] = await pool.query<ExpenseRow[]>(
      'SELECT id, description, category, amount, DATE_FORMAT(incurred_at, "%Y-%m-%d") AS incurred_at FROM expenses ORDER BY incurred_at DESC LIMIT 50'
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { description, category, amount, incurred_at } = req.body;

    if (!description || !category || typeof amount !== 'number' || !incurred_at) {
      return res.status(400).json({ message: 'description, category, amount and incurred_at are required' });
    }

    const [result] = await pool.execute(
      'INSERT INTO expenses (description, category, amount, incurred_at) VALUES (:description, :category, :amount, :incurred_at)',
      { description, category, amount, incurred_at }
    );

    const insertId = (result as { insertId: number }).insertId;
    res.status(201).json({ id: insertId, description, category, amount, incurred_at });
  } catch (error) {
    next(error);
  }
});

export default router;
