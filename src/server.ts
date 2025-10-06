import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectToDatabase } from './db/mongoose';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

async function start() {
  await connectToDatabase(process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory');
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server', err);
  process.exit(1);
});


