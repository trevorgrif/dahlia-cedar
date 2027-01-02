import { cn } from "cn";

export function CalendareWeekTitle() {
  const _styling = {
    container: cn("grid grid-cols-7"),
    item: cn("text-center text-xs text-neutral-400"),
  };

  return (
    <div className={_styling.container}>
      <div className={_styling.item}>Su</div>
      <div className={_styling.item}>Mo</div>
      <div className={_styling.item}>Tu</div>
      <div className={_styling.item}>We</div>
      <div className={_styling.item}>Th</div>
      <div className={_styling.item}>Fr</div>
      <div className={_styling.item}>Sa</div>
    </div>
  );
}

export function CalendareQuarterLabel() {
  const _styling = {
    container: cn("grid grid-rows-4 gap-y-2 items-center"),
    item: cn("text-center text-xs text-neutral-400"),
  };

  return (
    <div className={_styling.container}>
      <div className={_styling.item}>Q1</div>
      <div className={_styling.item}>Q2</div>
      <div className={_styling.item}>Q3</div>
      <div className={_styling.item}>Q4</div>
    </div>
  );
}
