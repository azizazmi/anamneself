const crypto = require('crypto');
const supabase = require('../config/supabase');

const USER_PUBLIC_COLUMNS =
  'id, full_name, email, role, birth_date, gender, phone, str_number, created_at';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function sanitizeUser(user) {
  if (!user) return null;
  const { password_hash: _removed, ...safeUser } = user;
  return safeUser;
}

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
    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Password minimal 6 karakter',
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
      return res.status(409).json({
        success: false,
        error: 'Email sudah terdaftar. Silakan masuk.',
      });
    }

    const payload = {
      full_name: full_name.trim(),
      email: normalizedEmail,
      password_hash: hashPassword(String(password)),
      role,
      birth_date: birth_date || null,
      gender: gender === 'L' || gender === 'P' ? gender : null,
      phone: phone ? phone.trim() : null,
      str_number: role === 'doctor' && str_number ? str_number.trim() : null,
    };

    const { data, error } = await supabase
      .from('users')
      .insert([payload])
      .select(USER_PUBLIC_COLUMNS)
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
      return res.status(400).json({
        success: false,
        error: 'Email dan password wajib diisi',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (error) throw error;
    if (!user || !verifyPassword(String(password), user.password_hash)) {
      return res.status(401).json({
        success: false,
        error: 'Email atau password salah.',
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

    res.json({ success: true, data: sanitizeUser(user) });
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
      .select(USER_PUBLIC_COLUMNS)
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!data) {
      return res.status(404).json({ success: false, error: 'Pengguna tidak ditemukan' });
    }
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
      .select(USER_PUBLIC_COLUMNS)
      .single();

    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
