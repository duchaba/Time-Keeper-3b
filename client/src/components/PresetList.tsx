import { usePresets, useDeletePreset } from "@/hooks/use-presets";
import { Button } from "@/components/ui/button";
import { Trash2, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDuration } from "@/lib/utils"; // Assuming helper or defining inline

function formatSeconds(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

interface PresetListProps {
  onSelect: (duration: number) => void;
}

export function PresetList({ onSelect }: PresetListProps) {
  const { data: presets, isLoading } = usePresets();
  const { mutate: deletePreset } = useDeletePreset();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 animate-pulse mt-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-secondary/50 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!presets?.length) {
    return (
      <div className="text-center py-8 text-muted-foreground/50 border border-dashed border-border/50 rounded-xl mt-6 bg-secondary/20">
        <p>No presets saved yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
      {presets.map((preset) => (
        <div
          key={preset.id}
          className="group relative flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/60 border border-transparent hover:border-primary/20 transition-all duration-200"
        >
          <div 
            className="flex-1 cursor-pointer"
            onClick={() => onSelect(preset.duration)}
          >
            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {preset.name}
            </h4>
            <p className="text-sm text-muted-foreground font-mono mt-1">
              {formatSeconds(preset.duration)}
            </p>
          </div>
          
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
              onClick={() => onSelect(preset.duration)}
            >
              <Play className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={(e) => {
                e.stopPropagation();
                deletePreset(preset.id);
              }}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
