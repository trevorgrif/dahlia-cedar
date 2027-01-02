import dayjs, { type Dayjs } from "dayjs";
import { atom, Provider, type Store } from "jotai";
import { type PropsWithChildren } from "react";
import { CalendarBody } from "./calendar-body";
import { CalendarHeader } from "./calendar-header";
import { cn } from "cn";

export const calendar_view = atom(dayjs());
export const calendar_value = atom<Dayjs | null>(null);
export const calendar_range_value = atom<{
  start: Dayjs | null;
  end: Dayjs | null;
}>({ start: null, end: null });

export function Calendar({
  children,
  styling,
  options: { store } = {},
}: PropsWithChildren<{
  options?: { store?: Store };
  styling?: { container?: string };
}>) {
  const _styling = {
    container: cn(
      "flex max-w-full min-w-fit flex-col gap-2",
      styling?.container,
    ),
  };

  return (
    <Provider store={store}>
      <div className={_styling.container}>{children}</div>
    </Provider>
  );
}

Calendar.Header = CalendarHeader;
Calendar.Body = CalendarBody;
