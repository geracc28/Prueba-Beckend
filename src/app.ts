import express from 'express';
import cors from 'cors';
import userRoutes from './routes/Users.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

export default app;