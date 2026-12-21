const supabase = require('../config/supabase');

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { full_name, email, role = 'patient' } = req.body;
    if (!full_name || !email) {
      return res.status(400).json({ success: false, error: 'Nama dan email wajib diisi' });
    }

    const { data, error } = await supabase
      .from('users')
      .insert([{ full_name, email: email.toLowerCase(), role }])
      .select()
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
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: 'Email wajib diisi' });
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single();

    if (error || !data) {
      return res.status(404).json({ success: false, error: 'Akun tidak ditemukan' });
    }
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};