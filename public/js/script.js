const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});


const studentsGrid = document.getElementById('studentsGrid');
const studentForm = document.getElementById('studentForm');
const apiStatus = document.getElementById('apiStatus');

async function loadStudents() {
  if (!studentsGrid) return;

  try {
    const response = await fetch('/students');
    const result = await response.json();

    studentsGrid.innerHTML = '';

    result.data.forEach((student) => {
      const card = document.createElement('article');
      card.className = 'student-card';
      card.innerHTML = `
        <h3>${student.name}</h3>
        <p>Група: ${student.group}</p>
        <span>ID: ${student.id}</span>
      `;
      studentsGrid.appendChild(card);
    });

    apiStatus.textContent = `Завантажено записів: ${result.count}`;
  } catch (error) {
    apiStatus.textContent = 'Не вдалося отримати дані з API';
  }
}

studentForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('studentName').value.trim();
  const group = document.getElementById('studentGroup').value.trim();

  if (!name || !group) return;

  await fetch('/students', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, group })
  });

  studentForm.reset();
  loadStudents();
});

loadStudents();
