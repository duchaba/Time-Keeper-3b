import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Timer, Watch } from "lucide-react";

export function NavBar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Timer", icon: Timer },
    { href: "/stopwatch", label: "Stopwatch", icon: Watch },
  ];

  return (
    <nav className="flex justify-center p-6 mb-8">
      <div className="flex bg-secondary/50 p-1 rounded-2xl backdrop-blur-md border border-border/50 shadow-xl shadow-black/20">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href}>
              <button
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ease-out",
                  isActive
                    ? "bg-background text-primary shadow-lg shadow-black/10 scale-100 ring-1 ring-border/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "stroke-[2.5px]")} />
                <span>{link.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
