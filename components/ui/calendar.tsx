"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

import { cn } from "@/lib/utils";

export function Calendar({
  className,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row gap-4",
        month: "space-y-4",

        caption: "grid grid-cols-[auto_1fr_auto] items-center",
        caption_label: "text-sm font-medium text-center",
        table: "w-full",
        head_row: "flex",
        head_cell:
          "w-8 text-center text-xs font-normal text-muted-foreground",

        row: "flex w-full mt-2",
        cell: "w-8 h-8 text-center",

        day: "h-5 w-5 hover:bg-accent hover:text-accent-foreground",
        day_button:
          "h-8 w-8 rounded-md focus-visible:outline-none focus-visible:ring-0",

        day_today: "border-liva-orange text-liva-orange font-semibold",

        // v8 key
        day_selected: "bg-liva-orange text-white hover:bg-liva-orange",
        // v9 key
        selected: "bg-liva-orange text-white hover:bg-liva-orange",



        day_outside: "text-muted-foreground opacity-50",
        day_disabled: "opacity-50",
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}
