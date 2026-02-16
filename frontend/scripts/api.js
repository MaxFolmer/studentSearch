const API =
  (window.__STUDENTS_API_URL__ || "http://localhost:3000") + "/api/students";
async function fetchJson(url, options = {}) {
  const r = await fetch(url, options);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
export function getStudents(s = "") {
  return fetchJson(s ? `${API}?search=${encodeURIComponent(s)}` : API);
}
export function createStudent(st) {
  return fetchJson(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(st),
  });
}
export function updateStudent(id, d) {
  return fetchJson(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
  });
}
export function deleteStudent(id) {
  return fetchJson(`${API}/${id}`, { method: "DELETE" });
}
