import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";
import { cn } from "@/lib/utils";

interface ControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onLap?: () => void;
  variant?: "timer" | "stopwatch";
}

export function Controls({ 
  isRunning, 
  onStart, 
  onPause, 
  onReset, 
  onLap,
  variant = "timer" 
}: ControlsProps) {
  const isTimer = variant === "timer";
  const activeColorClass = isTimer 
    ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/25" 
    : "bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/25";

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6 mt-8">
      {/* Secondary Action (Reset) */}
      <Button
        variant="secondary"
        size="lg"
        onClick={onReset}
        className="h-14 w-14 rounded-full p-0 shadow-lg border border-white/5 hover:border-white/10 hover:bg-secondary/80 transition-all active:scale-95"
      >
        <RotateCcw className="w-5 h-5" />
      </Button>

      {/* Primary Action (Start/Pause) */}
      <Button
        size="lg"
        onClick={isRunning ? onPause : onStart}
        className={cn(
          "h-20 w-20 rounded-full p-0 shadow-xl transition-all duration-300 hover:scale-105 active:scale-95",
          isRunning 
            ? "bg-secondary border border-border text-foreground hover:bg-secondary/80" 
            : activeColorClass
        )}
      >
        {isRunning ? (
          <Pause className="w-8 h-8 fill-current" />
        ) : (
          <Play className="w-8 h-8 fill-current ml-1" />
        )}
      </Button>

      {/* Tertiary Action (Lap) - Only for stopwatch */}
      {!isTimer && (
        <Button
          variant="secondary"
          size="lg"
          onClick={onLap}
          disabled={!isRunning}
          className="h-14 w-14 rounded-full p-0 shadow-lg border border-white/5 hover:border-white/10 hover:bg-secondary/80 transition-all active:scale-95 disabled:opacity-30"
        >
          <Flag className="w-5 h-5" />
        </Button>
      )}
      
      {/* Placeholder for symmetry in timer mode if needed, or remove */}
      {isTimer && <div className="w-14" />}
    </div>
  );
}
