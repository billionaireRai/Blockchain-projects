// utility functions related to date formating...

export const ReadableDateFormat = (date?: string) => {
  if (!date) return null ;

  const parsedDate = new Date(date) ;

  if (Number.isNaN(parsedDate.getTime())) return null ;

  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(parsedDate);
};