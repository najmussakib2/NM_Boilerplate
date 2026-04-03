import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import globalErrorHandler from './app/middlewares/globalErrorhandler.js';
import notFound from './app/middlewares/notFound.js';
import router from './app/routes/index.js';
import config from './app/config/index.js';
import path from 'path';
import url from 'url';
import { getImages } from './app/utils/ImageController.js';

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  `${config.domain_link_second}`,
  `${config.domain_link}`
];

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());


app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  allowedHeaders: ['Content-Type', 'Authorization','authorization','timezone'],
  credentials: true
}));

// Routes
getImages(app)
app.use('/api/v1', router);

//===================deploy==============

const __dirname = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');

if (config.NODE_ENV === "production") {

  app.use(express.static(path.join(__dirname, 'client', 'dist')));

  // All other requests are routed to React's index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client', 'dist', 'index.html'));
  });
} else {
  app.get("/", (req, res) => {
    res.send("API is running..");
  });
}


//===================deploy==============

// Error Handling
app.use(globalErrorHandler);
app.use(notFound);

export default app;


