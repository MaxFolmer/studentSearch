import { filters } from "./state.js";
export function applyFilters(list) {
  return list.filter((st) => {
    const fio = (st.surname + " " + st.name + " " + st.lastname).toLowerCase();
    if (filters.fio && !fio.includes(filters.fio.toLowerCase())) return false;
    if (filters.faculty && st.faculty !== filters.faculty) return false;
    if (filters.start && String(st.studyStart) !== String(filters.start))
      return false;
    if (filters.end && String(+st.studyStart + 4) !== String(filters.end))
      return false;
    return true;
  });
}
