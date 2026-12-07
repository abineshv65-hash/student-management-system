// Checks the request body and returns cleaned data plus a list of errors
function validateStudent(body = {}) {
  const errors = [];
  const name = String(body.name ?? '').trim();
  const rollNo = String(body.roll_no ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const department = String(body.department ?? '').trim();
  const year = Number(body.year);

  if (name.length < 3) errors.push('name must be at least 3 characters');
  if (!rollNo) errors.push('roll_no is required');
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('email must be a valid email address');
  if (!/^\d{10}$/.test(phone)) errors.push('phone must be exactly 10 digits');
  if (!department) errors.push('department is required');
  if (!Number.isInteger(year) || year < 1 || year > 4) errors.push('year must be a number from 1 to 4');

  return { errors, data: { name, roll_no: rollNo, email, phone, department, year } };
}

module.exports = { validateStudent };
