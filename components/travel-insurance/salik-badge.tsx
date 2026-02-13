"use client";

import { Database } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function SalikBadge() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 text-xs font-medium">
            <Database className="w-3 h-3" />
            Auto-filled
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>This field was pre-populated from your Salik profile</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
