import *as express from 'express';
import *as dotenv from 'dotenv';
import *as cors from 'cors';
import routes from './routes';
import { connectDB } from './config/db.config';

import userRoutes from './routes/user.routes';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.use('/api', userRoutes);


export default app;
