import { useEffect, useState } from 'react';

const EMPTY = { name: '', roll_no: '', email: '', phone: '', department: '', year: '' };
const DEPARTMENTS = ['CSE', 'CSBS', 'IT', 'AI & DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
const YEARS = [['1', '1st Year'], ['2', '2nd Year'], ['3', '3rd Year'], ['4', '4th Year']];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 3) e.name = 'Enter a name with at least 3 characters.';
  else if (!/^[A-Za-z .]+$/.test(v.name.trim())) e.name = 'Name can only contain letters, spaces and dots.';
  if (!v.roll_no.trim()) e.roll_no = 'Roll number is required.';
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!/^\d{10}$/.test(v.phone.trim())) e.phone = 'Phone must be exactly 10 digits.';
  if (!v.department) e.department = 'Select a department.';
  if (!v.year) e.year = 'Select a year.';
  return e;
}

export default function StudentForm({ student, onSave, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValues(student ? { ...student, year: String(student.year) } : EMPTY);
    setErrors({});
    setFormError('');
  }, [student]);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    const message = await onSave({
      id: values.id,
      name: values.name.trim(),
      roll_no: values.roll_no.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      department: values.department,
      year: Number(values.year),
    });
    setSaving(false);
    // On success the parent clears "editing"; for a new student, clear the form here
    if (message) setFormError(message);
    else if (!student) { setValues(EMPTY); setFormError(''); }
  };

  const field = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={values[name]} onChange={change} className={errors[name] ? 'invalid' : ''} {...props} />
      <small className="err">{errors[name]}</small>
    </label>
  );

  const select = (name, label, options) => (
    <label>
      {label}
      <select name={name} value={values[name]} onChange={change} className={errors[name] ? 'invalid' : ''}>
        <option value="">Select</option>
        {options.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}
      </select>
      <small className="err">{errors[name]}</small>
    </label>
  );

  return (
    <form className="panel" onSubmit={submit} noValidate>
      <h2>{student ? 'Edit student' : 'Register a student'}</h2>
      {field('name', 'Full name', { autoComplete: 'off' })}
      {field('roll_no', 'Roll number')}
      {field('email', 'Email', { type: 'email' })}
      {field('phone', 'Phone', { inputMode: 'numeric', maxLength: 10 })}
      {select('department', 'Department', DEPARTMENTS)}
      {select('year', 'Year', YEARS)}
      {formError && <p className="banner" role="alert">{formError}</p>}
      <div className="row">
        <button className="btn primary" type="submit" disabled={saving}>
          {saving ? 'Saving...' : student ? 'Update student' : 'Add student'}
        </button>
        {student && <button className="btn" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
