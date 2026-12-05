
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
        const medicalProfile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        return res.json(medicalProfile || null);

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
        const b = req.body || {};

        let medicalProfile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        // Create profile if it does not exist
        if (!medicalProfile) {
            medicalProfile = {
                id: randomUUID(),
                user_id: req.user.id,
                public_id: randomUUID(),
                public_enabled: true,
                created_at: new Date().toISOString()
            };

            medicalProfiles.push(medicalProfile);
        }

        // Ensure QR identity exists
        if (!medicalProfile.public_id) {
            medicalProfile.public_id = randomUUID();
        }

        // Ensure public access has a default value
        if (typeof medicalProfile.public_enabled !== 'boolean') {
            medicalProfile.public_enabled = true;
        }

        // Update medical details
        medicalProfile.date_of_birth =
            b.date_of_birth || null;

        medicalProfile.blood_group =
            b.blood_group || null;

        medicalProfile.allergies =
            b.allergies || '';

        medicalProfile.conditions =
            b.conditions || '';

        medicalProfile.medications =
            b.medications || '';

        medicalProfile.additional_notes =
            b.additional_notes || '';

        // Emergency contact
        medicalProfile.contact_name =
            b.contact_name || '';

        medicalProfile.contact_phone =
            b.contact_phone || '';

        medicalProfile.updated_at =
            new Date().toISOString();

        return res.json({
            message: 'Profile saved successfully',
            profile: medicalProfile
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
        const medicalProfile = medicalProfiles.find(
            p => String(p.user_id) === String(req.user.id)
        );

        if (!medicalProfile) {
            return res.status(404).json({
                error: 'Save your medical profile first'
            });
        }

        // Toggle public QR access
        medicalProfile.public_enabled =
            !medicalProfile.public_enabled;

        medicalProfile.updated_at =
            new Date().toISOString();

        return res.json({
            public_enabled: medicalProfile.public_enabled,
            message: medicalProfile.public_enabled
                ? 'Public QR access enabled'
                : 'Public QR access revoked'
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
        const id = String(req.params.id || '').trim();

        if (!id) {
            return res.status(400).json({
                error: 'SafeCard ID is required'
            });
        }

        console.log('Public QR lookup:', id);

        // Find profile using the QR public_id
        const medicalProfile = medicalProfiles.find(
            p =>
                String(p.public_id) === id &&
                p.public_enabled === true
        );

        if (!medicalProfile) {
            console.log('Public profile not found or disabled');

            return res.status(404).json({
                error: 'Public profile unavailable or revoked'
            });
        }

        // Find account linked to the medical profile
        const user = users.find(
            u =>
                String(u.id) === String(medicalProfile.user_id)
        );

        // Only reject explicitly inactive users
        if (!user || user.active === false) {
            console.log('User missing or inactive');

            return res.status(404).json({
                error: 'Public profile unavailable or revoked'
            });
        }

        // Return only emergency information
        return res.json({
            name: user.name || '',
            date_of_birth: medicalProfile.date_of_birth || null,
            blood_group: medicalProfile.blood_group || '',
            allergies: medicalProfile.allergies || '',
            conditions: medicalProfile.conditions || '',
            medications: medicalProfile.medications || '',
            additional_notes: medicalProfile.additional_notes || '',
            contact_name: medicalProfile.contact_name || '',
            contact_phone: medicalProfile.contact_phone || ''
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
