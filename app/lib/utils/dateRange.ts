export function buildDateRange(dateFrom: string, selectedDays: number) {
  const start = new Date(dateFrom);
  const end = new Date(start);
  end.setDate(start.getDate() + Math.max(selectedDays - 1, 0));

  return {
    dateFrom: start.toISOString().slice(0, 10),
    dateTo: end.toISOString().slice(0, 10)
  };
}
