
import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import * as c from '../controllers/app.controller.js';

const r = Router();

// Public route
r.get('/public/:id', c.publicProfile);

// Protected routes
r.use(auth);

r.get('/dashboard', c.dashboard);
r.get('/profile', c.profile);
r.put('/profile', c.save);
r.delete('/profile', c.remove);
r.post('/qr/revoke', c.revoke);

export default r;
