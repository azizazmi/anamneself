const supabase = require('../config/supabase');

// GET /api/diseases
exports.getAllDiseases = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('diseases')
      .select('*')
      .order('ppk_number', { ascending: true });

    if (error) throw error;
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/diseases/complaints
exports.getComplaints = async (req, res) => {
  try {
    const { data, error } = await supabase.from('complaints').select('*');
    if (error) throw error;
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};