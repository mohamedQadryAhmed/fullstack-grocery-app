import express from 'express';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';

const app = express();
await connectDB();

const allowedOrigins = ['http://localhost:5173'];
// Middlewares
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.json({ message: 'hello' });
});

const port = process.env.PORT || 3300;
app.listen(port, () => {
  console.log(`server is running on http://localhost:${port}`);
});
