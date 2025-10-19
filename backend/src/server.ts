import express from 'express';
import cors from 'cors';
import expensesRouter from './routes/expenses.js';
import { appConfig } from './config.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/expenses', expensesRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(appConfig.port, () => {
  console.log(`API server listening on http://localhost:${appConfig.port}`);
});
