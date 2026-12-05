
import { randomUUID } from 'crypto';
import { users, medicalProfiles } from '../data/store.js';

// ================= DASHBOARD =================
export async function dashboard(req, res) {
    try {
        const profile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        const fields = [
            'date_of_birth',
            'blood_group',
            'allergies',
            'conditions',
            'medications'
        ];

        const completion = profile
            ? fields.filter(key => profile[key]).length * 20
            : 0;

        return res.json({
            profile: profile || null,
            completion
        });

    } catch (error) {
        console.error('Dashboard Error:', error);
        return res.status(500).json({
            error: 'Unable to load dashboard'
        });
    }
}


// ================= GET PROFILE =================
export async function profile(req, res) {
    try {
        const profile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        return res.json(profile || null);

    } catch (error) {
        console.error('Profile Error:', error);
        return res.status(500).json({
            error: 'Unable to fetch profile'
        });
    }
}


// ================= SAVE / UPDATE PROFILE =================
export async function save(req, res) {
    try {
        const b = req.body;

        let profile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        if (!profile) {
            profile = {
                id: randomUUID(),
                user_id: req.user.id,
                public_id: randomUUID(),
                public_enabled: true,
                created_at: new Date().toISOString()
            };

            medicalProfiles.push(profile);
        }

        // Update medical details
        profile.date_of_birth = b.date_of_birth || null;
        profile.blood_group = b.blood_group || null;
        profile.allergies = b.allergies || '';
        profile.conditions = b.conditions || '';
        profile.medications = b.medications || '';
        profile.additional_notes = b.additional_notes || '';

        // Emergency contact
        profile.contact_name = b.contact_name || '';
        profile.contact_phone = b.contact_phone || '';

        profile.updated_at = new Date().toISOString();

        return res.json({
            message: 'Profile saved successfully',
            profile
        });

    } catch (error) {
        console.error('Save Profile Error:', error);
        return res.status(500).json({
            error: 'Unable to save profile'
        });
    }
}


// ================= REVOKE / ENABLE QR =================
export async function revoke(req, res) {
    try {
        const profile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        if (!profile) {
            return res.status(404).json({
                error: 'Save profile first'
            });
        }

        profile.public_enabled = !profile.public_enabled;

        return res.json({
            public_enabled: profile.public_enabled
        });

    } catch (error) {
        console.error('QR Revoke Error:', error);
        return res.status(500).json({
            error: 'Unable to update QR access'
        });
    }
}


// ================= PUBLIC QR PROFILE =================
export async function publicProfile(req, res) {
    try {
        const profile = medicalProfiles.find(
            p =>
                p.public_id === req.params.id &&
                p.public_enabled === true
        );

        if (!profile) {
            return res.status(404).json({
                error: 'Public profile unavailable or revoked'
            });
        }

        const user = users.find(
            u => String(u.id) === String(profile.user_id)
        );

        if (!user || !user.active) {
            return res.status(404).json({
                error: 'Public profile unavailable or revoked'
            });
        }

        return res.json({
            name: user.name,
            date_of_birth: profile.date_of_birth,
            blood_group: profile.blood_group,
            allergies: profile.allergies,
            conditions: profile.conditions,
            medications: profile.medications,
            additional_notes: profile.additional_notes,
            contact_name: profile.contact_name,
            contact_phone: profile.contact_phone
        });

    } catch (error) {
        console.error('Public Profile Error:', error);
        return res.status(500).json({
            error: 'Unable to fetch public profile'
        });
    }
}


// ================= DELETE PROFILE =================
export async function remove(req, res) {
    try {
        const index = medicalProfiles.findIndex(
            p => String(p.user_id) === String(req.user.id)
        );

        if (index === -1) {
            return res.status(404).json({
                error: 'Profile not found'
            });
        }

        medicalProfiles.splice(index, 1);

        return res.json({
            deleted: true,
            message: 'Medical profile deleted successfully'
        });

    } catch (error) {
        console.error('Delete Profile Error:', error);
        return res.status(500).json({
            error: 'Unable to delete profile'
        });
    }
}
