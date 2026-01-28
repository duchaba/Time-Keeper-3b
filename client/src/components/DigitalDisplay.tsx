import { cn } from "@/lib/utils";

interface DigitalDisplayProps {
  value: string; // HH:MM:SS or MM:SS.ms
  label?: string;
  size?: "lg" | "xl";
  variant?: "timer" | "stopwatch";
}

export function DigitalDisplay({ value, label, size = "xl", variant = "timer" }: DigitalDisplayProps) {
  const isTimer = variant === "timer";
  
  return (
    <div className="flex flex-col items-center justify-center p-8 md:p-12">
      <div className="relative">
        {/* Glow effect */}
        <div 
          className={cn(
            "absolute inset-0 blur-3xl opacity-20 rounded-full",
            isTimer ? "bg-primary" : "bg-orange-500"
          )} 
        />
        
        <h1 
          className={cn(
            "relative z-10 font-mono font-bold tracking-wider leading-none select-none",
            "font-mono-nums tabular-nums",
            size === "xl" ? "text-6xl sm:text-8xl md:text-9xl" : "text-4xl sm:text-6xl",
            isTimer ? "text-primary text-glow" : "text-orange-400 drop-shadow-2xl"
          )}
        >
          {value}
        </h1>
      </div>
      
      {label && (
        <p className="mt-4 text-muted-foreground font-medium tracking-widest uppercase text-sm md:text-base">
          {label}
        </p>
      )}
    </div>
  );
}
