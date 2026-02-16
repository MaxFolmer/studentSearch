export function applySort(list, f, d = 1) {
  if (!f) return [...list];
  return [...list].sort((a, b) => {
    let aa, bb;
    switch (f) {
      case "fio":
        aa = (a.surname + " " + a.name + " " + a.lastname).toLowerCase();
        bb = (b.surname + " " + b.name + " " + b.lastname).toLowerCase();
        return aa > bb ? d : -d;
      case "faculty":
        aa = a.faculty.toLowerCase();
        bb = b.faculty.toLowerCase();
        return aa > bb ? d : -d;
      case "birthday":
        aa = new Date(a.birthday);
        bb = new Date(b.birthday);
        return (aa - bb) * d;
      case "study":
        aa = +a.studyStart;
        bb = +b.studyStart;
        return (aa - bb) * d;
    }
    return 0;
  });
}
