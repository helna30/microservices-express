const baseUrl = 'http://localhost:4000'; // karena kita expose user-service ke host:4000

async function fetchUsers() {
  try {
    const res = await fetch(`${baseUrl}/users`);
    const data = await res.json();
    populateTable(data);
  } catch (err) {
    console.error(err);
    alert('Gagal mengambil user. Pastikan service berjalan.');
  }
}

function populateTable(users) {
  const tbody = document.querySelector('#usersTable tbody');
  tbody.innerHTML = '';
  users.forEach(u => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${u.id}</td><td>${u.name}</td><td>${u.email}</td><td>${u.role}</td>`;
    tbody.appendChild(tr);
  });
}

document.getElementById('userForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const role = document.getElementById('role').value;

  const msgEl = document.getElementById('formMsg');
  msgEl.textContent = '';

  // Validasi sederhana
  if (!name || !email || !role) {
    msgEl.innerHTML = '<div class="text-danger">Semua field wajib diisi.</div>';
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msgEl.innerHTML = '<div class="text-danger">Email tidak valid.</div>';
    return;
  }

  try {
    const res = await fetch(`${baseUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role })
    });
    if (!res.ok) {
      const err = await res.json();
      msgEl.innerHTML = `<div class="text-danger">Error: ${err.message || res.statusText}</div>`;
      return;
    }
    const created = await res.json();
    msgEl.innerHTML = `<div class="text-success">User ${created.name} ditambahkan (id ${created.id}).</div>`;

    // reset form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('role').value = '';

    // update table (fetch ulang)
    fetchUsers();
  } catch (err) {
    console.error(err);
    msgEl.innerHTML = `<div class="text-danger">Gagal menyimpan user.</div>`;
  }
});

// init
fetchUsers();
