import * as api from "./api.js";
import {
  setStudents,
  students,
  addStudent,
  removeStudentById,
  filters,
  getSort,
  toggleSort,
} from "./state.js";

import { renderStudents, renderErrors } from "./render.js";
import { validateStudentForm } from "./validate.js";
import { applyFilters } from "./filters.js";
import { applySort } from "./sort.js";

function updateTable() {
  let list = applyFilters(students);

  const { field, dir } = getSort();
  if (field) {
    list = applySort(list, field, dir);
  }

  renderStudents(list);
}

async function init() {
  try {
    const loaded = await api.getStudents();
    setStudents(loaded || []);
    updateTable();
  } catch (e) {
    alert("Ошибка подключения к серверу");
  }
}
init();

document
  .getElementById("student-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const errors = validateStudentForm(data);
    if (errors.length) {
      renderErrors(errors);
      return;
    }

    renderErrors([]);

    const created = await api.createStudent(data);
    addStudent(created);

    updateTable();
    e.target.reset();
  });

// Фильтры
document.getElementById("filter-fio").addEventListener("input", (e) => {
  filters.fio = e.target.value.trim();
  updateTable();
});

document.getElementById("filter-faculty").addEventListener("change", (e) => {
  filters.faculty = e.target.value.trim();
  updateTable();
});

document.getElementById("filter-start").addEventListener("input", (e) => {
  filters.start = e.target.value.trim();
  updateTable();
});

document.getElementById("filter-end").addEventListener("input", (e) => {
  filters.end = e.target.value.trim();
  updateTable();
});

document.querySelectorAll("th[data-sort]").forEach((th) => {
  th.addEventListener("click", () => {
    toggleSort(th.dataset.sort);
    updateTable();
  });
});

document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("delete-btn")) return;

  const id = e.target.dataset.id;
  if (!confirm("Удалить студента?")) return;

  await api.deleteStudent(id);
  removeStudentById(id);
  updateTable();
});

function setupAutoFormatFIO() {
  const fields = ["surname", "name", "lastname"];

  fields.forEach((fieldName) => {
    const input = document.querySelector(`input[name="${fieldName}"]`);

    input.addEventListener("input", (e) => {
      let value = e.target.value;

      value = value.replace(/[^А-Яа-яЁё]/g, "");

      if (value.length > 0) {
        value = value[0].toUpperCase() + value.slice(1).toLowerCase();
      }

      e.target.value = value;
    });
  });
}

setupAutoFormatFIO();

function setupBirthdayLimits() {
  const birthdayInput = document.querySelector('input[name="birthday"]');

  const today = new Date();
  const maxDate = today.toISOString().split("T")[0];

  const minDateObj = new Date();
  minDateObj.setFullYear(minDateObj.getFullYear() - 14);
  const minDate = minDateObj.toISOString().split("T")[0];

  birthdayInput.setAttribute("max", maxDate);
  birthdayInput.setAttribute("min", "1925-01-01"); // базовый минимум
}
setupBirthdayLimits();

function setupLiveValidation() {
  const form = document.getElementById("student-form");

  form.querySelectorAll("input, select").forEach((input) => {
    input.addEventListener("input", () => {
      const field = input.name;
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = validateStudentForm(data);

      if (errors.some((e) => e.toLowerCase().includes(field.toLowerCase()))) {
        input.classList.add("input-error");
      } else {
        input.classList.remove("input-error");
      }
    });
  });
}

setupLiveValidation();

function setupBirthdayFormat() {
  const input = document.querySelector('input[name="birthday"]');

  input.addEventListener("change", (e) => {
    const raw = e.target.value;
    if (!raw) return;

    const [year, month, day] = raw.split("-");
    const formatted = `${day}.${month}.${year}`;

    const display = document.getElementById("birthday-display");
    display.textContent = formatted;
  });
}

setupBirthdayFormat();

function setupStudyStartMask() {
  const input = document.querySelector('input[name="studyStart"]');
  const currentYear = new Date().getFullYear();

  input.addEventListener("input", () => {
    let v = input.value.replace(/\D/g, "");

    if (v.length === 1) {
      v = "200" + v;
    } else if (v.length === 2) {
      v = "20" + v;
    }

    const year = Number(v);
    if (year < 2000 || year > currentYear) {
      input.classList.add("input-error");
    } else {
      input.classList.remove("input-error");
    }

    input.value = v.slice(0, 4);
  });
}

setupStudyStartMask();
