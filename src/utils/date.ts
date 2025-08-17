export const formatDate = (iso?: string) => {
  if (!iso) {
    return "-"; // no date → just a dash
  }

  const day = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));

  return day.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

export const isOverdue = (due?: string, done?: boolean) => {
  // if (!due) {
  //     return false;

  // } const end = new Date(due + 'T23:59:59');
  // return !done && end < new Date();
  if (!due) return false;
  const hasTime = due.length > 10;
  const end = new Date(hasTime ? due : `${due}T23:59:59`);
  if (Number.isNaN(end.getTime())) return false;
  return !done && end.getTime() < Date.now();
};
