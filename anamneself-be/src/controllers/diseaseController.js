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

// GET /api/diseases/complaints/:slug/questions
exports.getQuestionsByComplaint = async (req, res) => {
  try {
    const { slug } = req.params;

    const { data: complaint, error: cErr } = await supabase
      .from('complaints')
      .select('id, slug, title')
      .eq('slug', slug)
      .single();
    if (cErr || !complaint) {
      return res.status(404).json({ success: false, error: 'Complaint not found' });
    }

    const { data: questions, error: qErr } = await supabase
      .from('questions')
      .select('id, sort_order, prompt_text, answer_type, logic_note, symptom_options(id, code, category, label, option_type, notes)')
      .eq('complaint_id', complaint.id)
      .order('sort_order', { ascending: true });
    if (qErr) throw qErr;

    res.json({ success: true, complaint, questions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};