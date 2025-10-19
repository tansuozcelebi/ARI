import 'dotenv/config';

type DbConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
};

export const dbConfig: DbConfig = {
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? '3306'),
  user: process.env.DB_USER ?? 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'ari'
};

export const appConfig = {
  port: Number(process.env.PORT ?? '3001')
};
