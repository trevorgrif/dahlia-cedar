import { Switch } from "@base-ui/react/switch";
import { cn } from "cn";

export function SwitchThumb({ styling }: { styling?: { container?: string } }) {
  const _styling = {
    container: cn(
      "size-4 rounded-full bg-white shadow transition-transform motion-reduce:transition-none data-checked:translate-x-5",
      styling?.container,
    ),
  };

  return <Switch.Thumb className={_styling.container} />;
}
