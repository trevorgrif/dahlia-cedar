import type { Dayjs } from "dayjs";

export type CalendarViewResponse = {
  view: Dayjs[];
  start: Dayjs;
  end: Dayjs;
};

export function generateYearView(view: Dayjs): CalendarViewResponse {
  const startOfDecadeYear = Math.floor(view.year() / 12) * 12;
  const _first = view.year(startOfDecadeYear).startOf("year");
  const _end = _first.add(11, "year");

  const _diff = _end.diff(_first, "year") + 1;

  const _days = Array.from({ length: _diff }, (_, i) => _first.add(i, "year"));

  return {
    view: _days,
    start: _first,
    end: _end,
  };
}

export function generateMonthView(view: Dayjs): CalendarViewResponse {
  const _first = view.startOf("year");
  const _end = view.endOf("year");

  const _diff = _end.diff(_first, "month") + 1;

  const _days = Array.from({ length: _diff }, (_, i) => _first.add(i, "month"));
  const _before = Array.from({ length: _first.month() }, (_, i) =>
    _first.add(-i - 1, "month"),
  );
  const _after = Array.from({ length: 6 - _end.month() }, (_, i) =>
    _end.add(i + 1, "month"),
  );

  return {
    view: [..._before.reverse(), ..._days, ..._after],
    start: _first,
    end: _end,
  };
}

export function generateDayView(view: Dayjs): CalendarViewResponse {
  const _first = view.startOf("month");
  const _end = view.endOf("month");

  const _diff = _end.diff(_first, "days") + 1;

  const _days = Array.from({ length: _diff }, (_, i) => _first.add(i, "day"));
  const _before = Array.from({ length: _first.day() }, (_, i) =>
    _first.add(-i - 1, "day"),
  );
  const _after = Array.from({ length: 6 - _end.day() }, (_, i) =>
    _end.add(i + 1, "day"),
  );

  return {
    view: [..._before.reverse(), ..._days, ..._after],
    start: _first,
    end: _end,
  };
}
