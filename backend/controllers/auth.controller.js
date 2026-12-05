
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import {users} from '../data/store.js'

// ================= REGISTER =================
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (
            !name?.trim() ||
            !/^\S+@\S+\.\S+$/.test(email || '') ||
            !password ||
            password.length < 8
        ) {
            return res.status(400).json({
                error: 'Enter valid name, email and password (8+ characters)'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = users.find(
            user => user.email === normalizedEmail
        );

        if (existingUser) {
            return res.status(409).json({
                error: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = {
            id: Date.now().toString(),
            name: name.trim(),
            email: normalizedEmail,
            password_hash: hashedPassword,
            role: 'user',
            active: true
        };

        users.push(user);

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(201).json({
            message: 'Registration successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token
        });

    } catch (error) {
        console.error('Register Error:', error);

        return res.status(500).json({
            error: 'Registration failed'
        });
    }
}


// ================= LOGIN =================
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        const normalizedEmail = String(email).trim().toLowerCase();

        const user = users.find(
            u => u.email === normalizedEmail
        );

        if (
            !user ||
            !(await bcrypt.compare(password, user.password_hash))
        ) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        if (!user.active) {
            return res.status(403).json({
                error: 'Account deactivated'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            token
        });

    } catch (error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            error: 'Login failed'
        });
    }
}


// ================= GET CURRENT USER =================
export async function me(req, res) {
    try {
        const user = users.find(
            u => u.id === String(req.user.id)
        );

        if (!user) {
            return res.status(404).json({
                error: 'User not found'
            });
        }

        return res.status(200).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Get User Error:', error);

        return res.status(500).json({
            error: 'Unable to fetch user'
        });
    }
}
