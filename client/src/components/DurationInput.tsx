import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";

interface DurationInputProps {
  initialSeconds: number;
  onChange: (seconds: number) => void;
  disabled?: boolean;
}

export function DurationInput({ initialSeconds, onChange, disabled }: DurationInputProps) {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Sync state when initialSeconds changes (e.g. from preset)
  useEffect(() => {
    const h = Math.floor(initialSeconds / 3600);
    const m = Math.floor((initialSeconds % 3600) / 60);
    const s = initialSeconds % 60;
    setHours(h);
    setMinutes(m);
    setSeconds(s);
  }, [initialSeconds]);

  const handleChange = (type: 'h' | 'm' | 's', val: string) => {
    let num = parseInt(val) || 0;
    if (num < 0) num = 0;
    
    // Clamp values
    if (type === 'm' || type === 's') {
      if (num > 59) num = 59;
    }

    let newH = hours;
    let newM = minutes;
    let newS = seconds;

    if (type === 'h') newH = num;
    if (type === 'm') newM = num;
    if (type === 's') newS = num;

    setHours(newH);
    setMinutes(newM);
    setSeconds(newS);

    const totalSeconds = newH * 3600 + newM * 60 + newS;
    onChange(totalSeconds);
  };

  return (
    <div className="flex items-center gap-2 sm:gap-4 justify-center py-6 animate-in fade-in duration-300">
      <div className="flex flex-col gap-2">
        <Input
          type="number"
          min={0}
          max={99}
          value={hours.toString().padStart(2, '0')}
          onChange={(e) => handleChange('h', e.target.value)}
          disabled={disabled}
          className="w-16 sm:w-20 text-center text-xl sm:text-2xl font-mono h-14 bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20"
        />
        <Label className="text-center text-xs text-muted-foreground uppercase font-medium">Hrs</Label>
      </div>
      <span className="text-2xl sm:text-3xl text-muted-foreground/30 font-light pb-6">:</span>
      <div className="flex flex-col gap-2">
        <Input
          type="number"
          min={0}
          max={59}
          value={minutes.toString().padStart(2, '0')}
          onChange={(e) => handleChange('m', e.target.value)}
          disabled={disabled}
          className="w-16 sm:w-20 text-center text-xl sm:text-2xl font-mono h-14 bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20"
        />
        <Label className="text-center text-xs text-muted-foreground uppercase font-medium">Min</Label>
      </div>
      <span className="text-2xl sm:text-3xl text-muted-foreground/30 font-light pb-6">:</span>
      <div className="flex flex-col gap-2">
        <Input
          type="number"
          min={0}
          max={59}
          value={seconds.toString().padStart(2, '0')}
          onChange={(e) => handleChange('s', e.target.value)}
          disabled={disabled}
          className="w-16 sm:w-20 text-center text-xl sm:text-2xl font-mono h-14 bg-secondary/50 border-border/50 focus:border-primary focus:ring-primary/20"
        />
        <Label className="text-center text-xs text-muted-foreground uppercase font-medium">Sec</Label>
      </div>
    </div>
  );
}
