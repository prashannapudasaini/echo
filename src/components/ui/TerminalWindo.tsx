import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export function TerminalWindow({ children, title = "bash", className }: TerminalWindowProps) {
  return (
    <div className={cn("rounded-sm border border-white/10 bg-[#0d1117] overflow-hidden w-full", className)}>
      {/* Mac/Linux Terminal Header */}
      <div className="flex items-center px-4 py-2 bg-machined-gray border-b border-white/5">
        <div className="flex gap-2 mr-4">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
        </div>
        <span className="text-xs font-mono text-metric-gray opacity-70">
          root@echoforge:~/{title}
        </span>
      </div>
      
      {/* Code Payload */}
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-sm text-[#c9d1d9]">
          <code>{children}</code>
        </pre>
      </div>
    </div>
  );
}