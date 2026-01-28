import { Layout } from "@/components/Layout";
import { DigitalDisplay } from "@/components/DigitalDisplay";
import { Controls } from "@/components/Controls";
import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function StopwatchPage() {
  const [time, setTime] = useState(0); // in milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  
  const startTimeRef = useRef<number>(0);
  const requestRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);

  const animate = (timestamp: number) => {
    if (startTimeRef.current !== undefined) {
      const elapsed = timestamp - startTimeRef.current;
      setTime(accumulatedTimeRef.current + elapsed);
      requestRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = performance.now();
      requestRef.current = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(requestRef.current);
      accumulatedTimeRef.current = time;
    }
    return () => cancelAnimationFrame(requestRef.current);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    accumulatedTimeRef.current = 0;
  };

  const handleLap = () => {
    setLaps((prev) => [time, ...prev]);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const formatLapTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  return (
    <Layout>
      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-2xl overflow-hidden pb-12">
          <DigitalDisplay 
            value={formatTime(time)} 
            variant="stopwatch"
            label="Elapsed Time"
          />
          
          <div className="px-6">
            <Controls
              variant="stopwatch"
              isRunning={isRunning}
              onStart={handleStart}
              onPause={handlePause}
              onReset={handleReset}
              onLap={handleLap}
            />
          </div>
        </Card>

        {/* Laps List */}
        {laps.length > 0 && (
          <Card className="bg-secondary/20 border-border/30 overflow-hidden animate-in slide-in-from-bottom-4">
            <div className="p-4 border-b border-border/30 bg-secondary/30 flex justify-between items-center">
              <h3 className="font-semibold text-foreground/80">Laps</h3>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{laps.length} Total</span>
            </div>
            <ScrollArea className="h-[300px] w-full">
              <div className="divide-y divide-border/20">
                {laps.map((lapTime, index) => {
                  const lapNumber = laps.length - index;
                  const prevLapTime = laps[index + 1] || 0;
                  const splitTime = lapTime - prevLapTime; // Not quite right for reversed array logic, simpler to just show elapsed
                  
                  return (
                    <div 
                      key={lapNumber} 
                      className={cn(
                        "flex items-center justify-between p-4 hover:bg-white/5 transition-colors",
                        index === 0 && "bg-primary/5 text-primary font-medium"
                      )}
                    >
                      <span className="font-mono text-muted-foreground w-12 text-sm">#{lapNumber.toString().padStart(2, '0')}</span>
                      <span className="font-mono text-lg">{formatLapTime(lapTime)}</span>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </Card>
        )}
      </div>
    </Layout>
  );
}
