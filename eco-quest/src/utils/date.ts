export const formatDateKey = (date = new Date()) => date.toISOString().slice(0, 10);

export const getYesterdayKey = () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return formatDateKey(yesterday);
};

export const formatDisplayDate = (dateKey: string) => {
  const [year, month, day] = dateKey.split('-');
  return `${year}.${month}.${day}`;
};

