import mongoose from 'mongoose';
import {seedSuperAdmin } from './app/DB/index.js';
import config from './app/config/index.js';
import app from './app.js';

async function main() {
  try {
    await mongoose.connect(config.database_url);

    seedSuperAdmin();
    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (err) {
    console.log(err);
  }
}

main();

process.on('unhandledRejection', (err) => {
  console.log(`😈 unhandledRejection detected, shutting down...`, err);
  if (app) {
    app.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.log(`😈 uncaughtException detected, shutting down...`, err);
  process.exit(1);
});
