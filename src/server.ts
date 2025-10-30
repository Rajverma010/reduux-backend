// src/server.ts
import *as express from 'express';
import * as dotenv from 'dotenv';
import *as cors from 'cors';
import routes from './routes'; // your index routes

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API routes
app.use('/api', routes);

// Optional: a simple root route
app.get('/', (req, res) => {
  res.send('🚀 Backend is running!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
