
const API_BASE = 'http://localhost:3000/api';

/* -------------------------
   Admin Login (API-linked)
------------------------- */
async function login(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ username, password })
    });

    if (res.ok) {
        window.location.href = 'certificate_management.html';
    } else {
        alert('Invalid login');
    }
}

/* -------------------------
   Create Certificate
------------------------- */
async function createCertificate() {
    const student_name = document.getElementById('studentName').value;
    const student_id = document.getElementById('studentId').value;
    const course = document.getElementById('course').value;

    const res = await fetch(`${API_BASE}/certificates`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ student_name, student_id, course })
    });

    const data = await res.json();
    alert('Certificate created. ID: ' + data.id);
}

/* -------------------------
   Verify Certificate
------------------------- */
async function lookupCertificate() {
    const id = document.getElementById('certId').value;
    const output = document.getElementById('result');

    const res = await fetch(`${API_BASE}/certificates/${id}`);
    const data = await res.json();

    if (!data.valid) {
        output.innerHTML = '<p style="color:red;">❌ Invalid certificate</p>';
        return;
    }

    const c = data.certificate;
    output.innerHTML = `
        <p><strong>Name:</strong> ${c.student_name}</p>
        <p><strong>ID:</strong> ${c.student_id}</p>
        <p><strong>Course:</strong> ${c.course}</p>
        <p><strong>Issued:</strong> ${c.issue_date}</p>
        <p><strong>Hash:</strong> ${c.hash}</p>
        <p style="color:lightgreen;">✅ Certificate Verified</p>
    `;
}
