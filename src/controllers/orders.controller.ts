import { Request, Response } from 'express';
import Order from '../models/Order';
import Truck from '../models/Truck';
import Location from '../models/Location';
import { AuthRequest } from '../middleware/auth';
import { ca } from 'zod/v4/locales';

// Create una order
export async function createOrder(req: AuthRequest, res: Response) {
    try {
        const { truck, pickup, dropoff } = req.body;
        const userId = (req as any).user?.id;

        if (!truck || !pickup || !dropoff) {
            return res.status(400).json({ message: 'Campos requeridos: truck, pickup, dropoff' });
        }

        // Validar que existan los IDs proporcionados
        const [truckExists, pickupExists, dropoffExists] = await Promise.all([
        Truck.findById(truck),
        Location.findById(pickup),
        Location.findById(dropoff)
        ]);

        if (!truckExists) return res.status(404).json({ message: 'Truck no encontrado' });
        if (!pickupExists) return res.status(404).json({ message: 'Ubicación de pickup no encontrada' });
        if (!dropoffExists) return res.status(404).json({ message: 'Ubicación de dropoff no encontrada' });

        const order = await Order.create({
            user: userId,
            truck,
            pickup,
            dropoff,
            status: 'created',
        });

        res.status(201).json(order);
    } catch (err) {
        res.status(500).json({ message: 'Error al crear la orden', err });
    }
}

// Listar órdenes
export async function listOrders(req: Request, res: Response) {
    try {
        const orders = await Order.find()
        .populate('user', 'email')
        .populate('truck', 'year color plates')
        .populate('pickup', 'address latitude longitude')
        .populate('dropoff', 'address latitude longitude');

        res.json(orders);
    } catch (err: any) {
        res.status(500).json({ message: 'Error al listar las órdenes', err });
    }
}

// Obtener una orden por ID
export async function getOrder(req: Request, res: Response) {
    try {
        const orden = await Order.findById(req.params.id)
        .populate('user', 'email')
        .populate('truck', 'year color plates')
        .populate('pickup', 'address latitude longitude')
        .populate('dropoff', 'address latitude longitude');

        if (!orden) return res.status(404).json({ message: 'Orden no encontrada' });
        res.json(orden);
    } catch (err: any) {
        res.status(500).json({ message: 'Error al obtener la orden', err });
    }
}

// Actualizar una orden
export async function updateOrder(req: Request, res: Response) {
    try {
        const update = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!update) return res.status(404).json({ message: 'Orden no encontrada' });
        res.json(update);
    } catch (err: any) {
        res.status(500).json({ message: 'Error al actualizar la orden', err });
    }
}

// Eliminar una orden
export async function deleteOrder(req: Request, res: Response) {
    try {
        const deletd = await Order.findByIdAndDelete(req.params.id);
        if (!deletd) return res.status(404).json({ message: 'Orden no encontrada' });
        res.json({ message: 'Orden eliminada correctamente' });
    } catch (err: any) {
        res.status(500).json({ message: 'Error al eliminar la orden', err });
    }
}

// Cambiar estado de una orden
export async function changeStatus(req: Request, res: Response) {
    try {
        const { status } = req.body;
        const validStatuses = ['created', 'in_transit', 'completed'];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Status inválido '});
        }
        
        const update = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )

        .populate('truck', 'plates color')
        .populate('pickup', 'address')
        .populate('dropoff', 'address');

        if (!update) return res.status(404).json({ message: 'Orden no encontrada' });

        res.json({
            message: `Estado actualizado a "${status}"`,
            order: update
        });
    } catch (err: any) {
        res.status(500).json({ message: 'Error al cambiar el estado de la orden', err });
    }
}