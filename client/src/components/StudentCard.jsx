const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <article className="card">
      <h3>{student.name}</h3>
      <p className="tag">{student.roll_no}</p>
      <dl>
        <dt>Department</dt><dd>{student.department}</dd>
        <dt>Year</dt><dd>{YEARS[student.year - 1]}</dd>
        <dt>Email</dt><dd>{student.email}</dd>
        <dt>Phone</dt><dd>{student.phone}</dd>
      </dl>
      <div className="row">
        <button className="btn small" onClick={() => onEdit(student)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(student.id)}>Delete</button>
      </div>
    </article>
  );
}
