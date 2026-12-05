
import { users, reports } from '../data/store.js';

// ================= ADMIN OVERVIEW =================
export async function overview(req, res) {
    try {
        const totalUsers = users.length;
        const totalReports = reports.length;

        const pending = reports.filter(
            r => r.status === 'Reported'
        ).length;

        const verified = reports.filter(
            r => r.status === 'Verified'
        ).length;

        const resolved = reports.filter(
            r => r.status === 'Resolved'
        ).length;

        return res.json({
            users: totalUsers,
            reports: totalReports,
            pending,
            verified,
            resolved
        });

    } catch (error) {
        console.error('Admin Overview Error:', error);

        return res.status(500).json({
            error: 'Unable to fetch dashboard overview'
        });
    }
}


// ================= GET ALL USERS =================
export async function usersList(req, res) {
    try {
        const allUsers = users
            .slice()
            .reverse()
            .map(user => ({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                active: user.active
            }));

        return res.json(allUsers);

    } catch (error) {
        console.error('Admin Users Error:', error);

        return res.status(500).json({
            error: 'Unable to fetch users'
        });
    }
}


// ================= ACTIVATE / DEACTIVATE USER =================
export async function setUser(req, res) {
    try {
        const user = users.find(
            u => String(u.id) === String(req.params.id)
        );

        if (!user || user.role === 'admin') {
            return res.status(404).json({
                error: 'User not found'
            });
        }

        if (typeof req.body.active !== 'boolean') {
            return res.status(400).json({
                error: 'Active must be true or false'
            });
        }

        user.active = req.body.active;

        return res.json({
            id: user.id,
            name: user.name,
            email: user.email,
            active: user.active
        });

    } catch (error) {
        console.error('Set User Error:', error);

        return res.status(500).json({
            error: 'Unable to update user'
        });
    }
}
