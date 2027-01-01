import { Switch } from "@base-ui/react/switch";
import { cn } from "./cn";

export interface PaperSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  ariaLabel: string;
  ariaDescribedBy?: string;
  className?: string;
}

export function PaperSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  ariaLabel,
  ariaDescribedBy,
  className,
}: PaperSwitchProps) {
  return (
    <Switch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      className={cn("dk-switch", className)}
    >
      <Switch.Thumb className="dk-switch-thumb" />
    </Switch.Root>
  );
}
