const fioRegex = /^[А-ЯЁ][а-яё]+$/;

function isAtLeast14YearsOld(birthday) {
  const date = new Date(birthday);
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - 14);
  return date <= limit;
}

function validateBirthday(dateString) {
  const errors = [];
  if (!dateString) {
    errors.push("Введите дату рождения.");
    return errors;
  }

  const date = new Date(dateString);
  const today = new Date();

  if (isNaN(date.getTime())) {
    errors.push("Некорректная дата рождения.");
    return errors;
  }

  if (date.getFullYear() < 1900) {
    errors.push("Дата рождения должна быть не раньше 1900 года.");
  }

  if (date > today) {
    errors.push("Дата рождения не может быть в будущем.");
  }

  if (!isAtLeast14YearsOld(dateString)) {
    errors.push("Возраст должен быть не менее 14 лет.");
  }

  return errors;
}

function validateStudyStart(yearString) {
  const errors = [];
  const year = Number(yearString);
  const current = new Date().getFullYear();

  if (!yearString) {
    errors.push("Введите год начала обучения.");
    return errors;
  }

  if (isNaN(year) || year < 2000 || year > current) {
    errors.push(`Год начала обучения должен быть между 2000 и ${current}.`);
  }

  return errors;
}


export function validateStudentForm(data) {
  const errors = [];

  if (!fioRegex.test(data.surname)) {
    errors.push("Фамилия должна содержать только русские буквы, первая буква заглавная.");
  }

  if (!fioRegex.test(data.name)) {
    errors.push("Имя должно содержать только русские буквы, первая буква заглавная.");
  }

  if(data.lastname.trim() === '') {
    errors.push("Отчество не может быть пустым.");
  }

  if (!fioRegex.test(data.lastname)) {
    errors.push("Отчество должно содержать только русские буквы, первая буква заглавная.");
  }

  errors.push(...validateBirthday(data.birthday));

  errors.push(...validateStudyStart(data.studyStart));

  if (!data.faculty || !data.faculty.trim()) {
    errors.push("Выберите факультет.");
  }

  return errors;
}
