import { Layout } from "@/components/Layout";
import { DigitalDisplay } from "@/components/DigitalDisplay";
import { Controls } from "@/components/Controls";
import { DurationInput } from "@/components/DurationInput";
import { PresetList } from "@/components/PresetList";
import { PresetDialog } from "@/components/PresetDialog";
import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function TimerPage() {
  const [duration, setDuration] = useState(300); // 5 minutes default
  const [timeLeft, setTimeLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // When duration changes (via input or preset), reset the timer
  useEffect(() => {
    setTimeLeft(duration);
    setIsRunning(false);
    setIsFinished(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [duration]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  // Handle flash effect when finished
  useEffect(() => {
    if (isFinished) {
      // Could play sound here
      const timer = setTimeout(() => setIsFinished(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isFinished]);

  const handleStart = () => {
    if (timeLeft === 0) setTimeLeft(duration);
    setIsRunning(true);
    setIsFinished(false);
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(duration);
    setIsFinished(false);
  };

  // Format HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <Layout>
      <div className="flex flex-col gap-8">
        {/* Main Timer Card */}
        <Card className={cn(
          "bg-card/50 backdrop-blur-sm border-border/50 shadow-2xl overflow-hidden transition-all duration-500",
          isFinished && "ring-4 ring-primary ring-opacity-50 animate-pulse bg-primary/10"
        )}>
          {/* Only show inputs if NOT running to prevent jittery UI or editing while running */}
          {!isRunning && timeLeft === duration ? (
            <div className="relative">
              <DurationInput 
                initialSeconds={duration} 
                onChange={(s) => setDuration(s)} 
              />
            </div>
          ) : (
            <DigitalDisplay 
              value={formatTime(timeLeft)} 
              label={isFinished ? "Time's Up!" : "Remaining"}
            />
          )}

          <div className="pb-12 px-6">
            <Controls
              isRunning={isRunning}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
            />
          </div>
          
          {/* Progress Bar Background */}
          {duration > 0 && (
            <div className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full">
              <div 
                className="h-full bg-primary transition-all duration-1000 ease-linear"
                style={{ width: `${(timeLeft / duration) * 100}%` }}
              />
            </div>
          )}
        </Card>

        {/* Presets Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-foreground/80">Quick Presets</h2>
            {duration > 0 && (
              <PresetDialog currentDuration={duration} />
            )}
          </div>
          <Separator className="bg-border/50" />
          <PresetList onSelect={setDuration} />
        </div>
      </div>
    </Layout>
  );
}
