const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');

const SAFE_USER_FIELDS = 'id, full_name, email, role, birth_date, gender, phone, str_number, created_at';

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      role = 'patient',
      birth_date = null,
      gender = null,
      phone = null,
      str_number = null,
    } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Nama lengkap, email, dan password wajib diisi',
      });
    }
    if (!['patient', 'doctor'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Peran tidak valid' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (existing) {
      return res.status(409).json({ success: false, error: 'Email sudah terdaftar. Silakan masuk.' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const payload = {
      full_name: full_name.trim(),
      email: normalizedEmail,
      password_hash,
      role,
      birth_date: birth_date || null,
      gender: gender === 'L' || gender === 'P' ? gender : null,
      phone: phone ? phone.trim() : null,
      str_number: role === 'doctor' && str_number ? str_number.trim() : null,
    };

    const { data, error } = await supabase
      .from('users')
      .insert([payload])
      .select(SAFE_USER_FIELDS)
      .single();

    if (error) throw error;
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email dan password wajib diisi' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (error) throw error;
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Akun tidak ditemukan. Silakan daftar terlebih dahulu.',
      });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        success: false,
        error: `Email ini terdaftar sebagai ${user.role === 'doctor' ? 'Dokter' : 'Pasien'}, bukan ${
          role === 'doctor' ? 'Dokter' : 'Pasien'
        }.`,
      });
    }

    if (!user.password_hash) {
      return res.status(400).json({
        success: false,
        error: 'Akun ini belum memiliki password. Silakan daftar ulang atau set password terlebih dahulu.',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Password salah.' });
    }

    const { password_hash, ...safeUser } = user;
    res.json({ success: true, data: safeUser });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/auth/users/:id
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('users')
      .select(SAFE_USER_FIELDS)
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, error: 'Pengguna tidak ditemukan' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// PATCH /api/auth/users/:id
exports.updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, birth_date, gender, phone, str_number } = req.body;

    const updates = {};
    if (full_name !== undefined) updates.full_name = full_name.trim();
    if (birth_date !== undefined) updates.birth_date = birth_date || null;
    if (gender !== undefined) updates.gender = gender === 'L' || gender === 'P' ? gender : null;
    if (phone !== undefined) updates.phone = phone ? phone.trim() : null;
    if (str_number !== undefined) updates.str_number = str_number ? str_number.trim() : null;

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select(SAFE_USER_FIELDS)
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};