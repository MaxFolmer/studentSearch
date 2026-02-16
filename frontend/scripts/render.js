import { students } from "./state.js";

export function createStudentRow(student, index) {
  const tr = document.createElement("tr");

  const fullName = `${student.surname} ${student.name} ${student.lastname}`;

  const birthday = new Date(student.birthday);
  const birthdayStr = birthday.toLocaleDateString("ru-RU");

  const age = new Date().getFullYear() - birthday.getFullYear();

  const start = Number(student.studyStart);
  const end = start + 4;
  const now = new Date();

  const finished =
    now.getFullYear() > end ||
    (now.getFullYear() === end && now.getMonth() >= 8)
      ? "закончил"
      : `${now.getFullYear() - start + 1} курс`;
  tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${escape(fullName)}</td>
    <td>${escape(student.faculty)}</td>
    <td>${birthdayStr} (${age} лет)</td>
    <td>${start}-${end} (${finished})</td>
    <td>
      <button class="delete-btn" data-id="${student.id}">
        Удалить
      </button>
    </td>
  `;

  return tr;
}

export function renderStudents(list) {
  const body = document.getElementById("students-body");
  body.innerHTML = "";

  if (!list.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="6" style="opacity:0.7; padding:12px;">Нет студентов</td>`;
    body.appendChild(tr);
    return;
  }

  list.forEach((student, index) => {
    body.appendChild(createStudentRow(student, index));
  });
}

export function renderErrors(errors) {
  const box = document.getElementById("form-errors");
  box.innerHTML = errors.map((e) => `<div>• ${escape(e)}</div>`).join("");
}

function escape(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
