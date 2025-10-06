import express from 'express';
import cors from 'cors';
import userRoutes from './routes/Users.routes';
import truckRoutes from './routes/Trucks.routes';
import locationRoutes from './routes/Locations.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/trucks', truckRoutes);
app.use('/api/locations', locationRoutes);

export default app;