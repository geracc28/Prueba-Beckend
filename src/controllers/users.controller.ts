import { Request, Response } from "express";
import User from "../models/User";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";

export async function register(req: Request, res: Response) {
    const { email, password } = req.body;

    if(!email || !password) {
        return res.status(400).json({ message: 'Email y password son requeridos' });
    }

    const exist = await User.findOne({ email });
    if (exist) {
        return res.status(400).json({ message: 'Usuario ya existe' });
    }
    try {
        const user = new User({ email, password });
        await user.save();

        return res.status(201).json({ message: 'Usuario registrado correctamente' });
    } catch (error) {
        return res.status(500).json({ message: 'Error en el servidor' });
    }
}

export async function login(req: Request, res: Response) {
    const { email, password } = req.body;

    if(!email || !password) {
        return res.status(400).json({ message: 'Email y password son requeridos' });
    }

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: 'Email no encontrado' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
        return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    const token = generateToken({ id: user.id, email: user.email });

    return res.json({ token });
}