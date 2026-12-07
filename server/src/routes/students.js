const express = require('express');
const pool = require('../db');
const { validateStudent } = require('../validate');

const router = express.Router();

// Makes sure :id is a positive whole number
function parseId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'id must be a positive number' });
  req.id = id;
  next();
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0];
}

// REGISTER: POST /api/students
router.post('/', async (req, res, next) => {
  const { errors, data } = validateStudent(req.body);
  if (errors.length) return res.status(400).json({ errors });
  try {
    const [result] = await pool.query(
      'INSERT INTO students (name, roll_no, email, phone, department, year) VALUES (?, ?, ?, ?, ?, ?)',
      [data.name, data.roll_no, data.email, data.phone, data.department, data.year]
    );
    res.status(201).json(await findById(result.insertId));
  } catch (err) { next(err); }
});

// RETRIEVE ALL: GET /api/students  (optional ?search=text)
router.get('/', async (req, res, next) => {
  try {
    const search = String(req.query.search ?? '').trim();
    let rows;
    if (search) {
      const like = `%${search}%`;
      [rows] = await pool.query(
        'SELECT * FROM students WHERE name LIKE ? OR roll_no LIKE ? OR email LIKE ? OR department LIKE ? ORDER BY id',
        [like, like, like, like]
      );
    } else {
      [rows] = await pool.query('SELECT * FROM students ORDER BY id');
    }
    res.json({ count: rows.length, students: rows });
  } catch (err) { next(err); }
});

// RETRIEVE ONE: GET /api/students/:id
router.get('/:id', parseId, async (req, res, next) => {
  try {
    const student = await findById(req.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) { next(err); }
});

// UPDATE: PUT /api/students/:id
router.put('/:id', parseId, async (req, res, next) => {
  const { errors, data } = validateStudent(req.body);
  if (errors.length) return res.status(400).json({ errors });
  try {
    if (!(await findById(req.id))) return res.status(404).json({ error: 'Student not found' });
    await pool.query(
      'UPDATE students SET name = ?, roll_no = ?, email = ?, phone = ?, department = ?, year = ? WHERE id = ?',
      [data.name, data.roll_no, data.email, data.phone, data.department, data.year, req.id]
    );
    res.json(await findById(req.id));
  } catch (err) { next(err); }
});

// DELETE: DELETE /api/students/:id
router.delete('/:id', parseId, async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [req.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
