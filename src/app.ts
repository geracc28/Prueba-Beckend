import express from 'express';
import cors from 'cors';
import userRoutes from './routes/Users.routes';
import truckRoutes from './routes/Trucks.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/trucks', truckRoutes);

export default app;