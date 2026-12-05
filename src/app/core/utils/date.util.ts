import { differenceInCalendarDays } from 'date-fns';

export function calculateDateDifference(startDateStr?: string | null, endDateStr?: string | null): number {
  if (!startDateStr || !endDateStr) {
    return 0;
  }

  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return 0;
  }

  return differenceInCalendarDays(endDate, startDate);
}
