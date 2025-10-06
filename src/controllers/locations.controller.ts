import { Request, Response } from 'express';
import Location from '../models/Location';
import { getPlaceDetails } from '../utils/googleplaces';

// Crear una nueva ubicación
export async function createLocation(req: Request, res: Response) {
    try {
        const { place_id } = req.body;
        const userId = (req as any).user?.id;

        if (!place_id) {
            return res.status(400).json({ message: 'place_id es requerido' });
        }

        const exist = await Location.findOne({ place_id });
        if (exist) {
            return res.status(400).json({ message: 'Lo Locacion ya existe ', location: exist });
        }

        // Obtener detalles desde Google Places
        const place = await getPlaceDetails(place_id);

        const location = await Location.create({
            user: userId,
            place_id,
            address: place.address,
            latitude: place.lattitude,
            longitude: place.longitude
        });

        res.status(201).json(location);
    } catch (err) {
        res.status(500).json({ message: 'Error al crear location', err }); //pendiente
    }
}

// Listar todas las ubicaciones
export async function listLocations(req: Request, res: Response) {
    const userId = (req as any).user?.id;
    const locations = await Location.find({ user: userId });
    res.json(locations);
}

// Obtener una ubicación por ID
export async function getLocations(req: Request, res: Response) {
    const location = await Location.findById(req.params.id);
    if (!location) return res.status(404).json({ message: 'Location no encontrado' });
    res.json(location);
}

export async function updateLocation(req: Request, res: Response) {
    const { address, latitude, longitude } = req.body;
    const update = await Location.findByIdAndUpdate(
        req.params.id,
        { address, latitude, longitude },
        { new: true }
    );
    if (!update) return res.status(404).json({ message: 'Location no encontrado' });
    res.json(update);
}

export async function deleteLocation(req: Request, res: Response) {
    const deleted = await Location.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Location no encontrado' });
    res.json({ message: 'Location eliminado correctamente' });
}