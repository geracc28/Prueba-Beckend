import { Request, response, Response } from "express";
import Truck from "../models/Truck";
import { AuthRequest } from "../middleware/auth";
import { ca } from "zod/v4/locales";

// Crear un nuevo camión
export async function createTruck(req: AuthRequest, res: Response) {
    try {
        const { year, color, plates } = req.body;
        const userId = (req as any).user?.id; // Obtener ID del usuario autenticado

        if(!year || !color || !plates) {
            return res.status(400).json({ message: 'Año, color y placas son requeridos' });
        }

        const exist = await Truck.findOne({ plates });
        if (exist) {
            return res.status(400).json({ message: 'Ya existe un camión con estas placas' });
        }

        const truck = await Truck.create({ user: userId, year, color, plates });
        res.status(201).json(truck);
    } catch (error) {
        res.status(500).json({ message: 'Error al crear truck' });
    }
}

// Listar todos los camiones
export async function listTrucks(req: Request, res: Response) {
    const trucks = await Truck.find().populate('user', 'email');
    res.json(trucks);
}

// Obtener un camión por ID
export async function getTruck(req: Request, res: Response) {
    const truck = await Truck.findById(req.params.id).populate('user', 'email');
    if (!truck) return res.status(404).json({ message: 'Camión no encontrado' });
    res.json(truck);
}

// Actualizar un camión
export async function updateTruck(req: Request, res: Response) {
    const { year, color, plates } = req.body;
    const update = await Truck.findByIdAndUpdate(
        req.params.id,
        { year, color, plates },
        { new: true }
    );
    if (!update) return res.status(404).json({ message: 'Camión no encontrado' });
    res.json(update);
}

// Eliminar un camión
export async function deleteTruck(req: Request, res: Response) {
    const deleted = await Truck.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Camión no encontrado' });
    res.json({ message: 'Camión eliminado correctamente' });
}