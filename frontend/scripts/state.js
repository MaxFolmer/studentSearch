export let students = [];

export const filters = {
  fio: "",
  faculty: "",
  start: "",
  end: "",
};

// Переменные сортировки
let sortField = null; 
let sortDirection = 1;

export function setStudents(list) {
  students = [...list];
}

export function addStudent(student) {
  students.push(student);
}

export function removeStudentById(id) {
  students = students.filter((s) => s.id !== id);
}

export function getSort() {
  return {
    field: sortField,
    dir: sortDirection,
  };
}

export function toggleSort(fieldName) {
  if (sortField === fieldName) {
    sortDirection = -sortDirection;
  } else {
    sortField = fieldName;
    sortDirection = 1;
  }
}
