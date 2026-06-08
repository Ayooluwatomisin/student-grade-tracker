const STORAGE_KEY = 'studentGrades';

let grades = [];

const form = document.getElementById('gradeForm');
const courseNameInput = document.getElementById('courseName');
const courseScoreInput = document.getElementById('courseScore');
const tbody = document.getElementById('gradesBody');
const averageDisplay = document.getElementById('averageDisplay');
const emptyMessage = document.getElementById('emptyMessage');

function loadFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      grades = JSON.parse(stored);
    } catch {
      grades = [];
    }
  }
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(grades));
}

function getGradeColor(score) {
  if (score >= 70) return 'score-high';
  if (score >= 50) return 'score-medium';
  return 'score-low';
}

function calculateAverage() {
  if (grades.length === 0) return null;
  const sum = grades.reduce((acc, g) => acc + g.score, 0);
  return sum / grades.length;
}

function updateAverage() {
  const avg = calculateAverage();
  if (avg === null) {
    averageDisplay.textContent = '—';
    averageDisplay.classList.add('zero');
  } else {
    averageDisplay.textContent = avg.toFixed(1);
    averageDisplay.classList.remove('zero');
  }
}

function renderTable() {
  tbody.innerHTML = '';

  if (grades.length === 0) {
    emptyMessage.classList.remove('hidden');
    return;
  }

  emptyMessage.classList.add('hidden');

  for (const [index, grade] of grades.entries()) {
    const tr = document.createElement('tr');

    const nameTd = document.createElement('td');
    nameTd.className = 'course-name';
    nameTd.textContent = grade.name;
    tr.appendChild(nameTd);

    const scoreTd = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `score-badge ${getGradeColor(grade.score)}`;
    badge.textContent = grade.score;
    scoreTd.appendChild(badge);
    tr.appendChild(scoreTd);

    const actionTd = document.createElement('td');
    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteGrade(index));
    actionTd.appendChild(delBtn);
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  }
}

function deleteGrade(index) {
  grades.splice(index, 1);
  saveToStorage();
  renderTable();
  updateAverage();
}

function addGrade(name, score) {
  grades.push({ name, score });
  saveToStorage();
  renderTable();
  updateAverage();
}

function init() {
  loadFromStorage();
  renderTable();
  updateAverage();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = courseNameInput.value.trim();
    const score = Number(courseScoreInput.value);

    if (!name) return;
    if (isNaN(score) || score < 0 || score > 100) return;

    addGrade(name, score);
    form.reset();
    courseNameInput.focus();
  });
}

init();
