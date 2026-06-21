export function formatResumeDate(value) {
  if (!value) return 'Present';
  const [year, month] = value.split('-');
  if (!month) return year;
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
    .format(new Date(Number(year), Number(month) - 1));
}
