"use client";

import { CalendarIcon } from "lucide-react";
import React, { useCallback, useMemo, useState } from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import dayjs from "dayjs";
import { type DateRange } from "react-day-picker";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Label } from "./label";

interface OnChangeArgs {
  startDate: string;
  endDate: string;
}

interface DatePickerProps {
  label: string;
  value?: {
    startDate: string;
    endDate: string;
  };
  onChange: (e: OnChangeArgs) => void;
}

function DatePicker({ label, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    from: new Date(),
    to: new Date(),
  });

  const date = useMemo(
    () => ({
      startDate: dayjs(dateRange.from).format("DD/MM/YYYY"),
      endDate: dayjs(dateRange.to).format("DD/MM/YYYY"),
    }),
    [dateRange.from, dateRange.to],
  );

  const handleDateSelect = (range: DateRange | undefined) => {
    if (range) {
      setDateRange(range);
      if (range.from && range.to) {
        onChange({
          startDate: dayjs(range.from).format("YYYY-MM-DD"),
          endDate: dayjs(range.to).format("YYYY-MM-DD"),
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-3 flex-1">
      <Label htmlFor="date" className="px-1">
        {label || "Date"}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full justify-between font-normal px-3"
          >
            {`${date.startDate} - ${date.endDate}` || "Select date Range"}
            <CalendarIcon className="" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[380px] overflow-hidden p-0">
          <Calendar
            mode="range"
            defaultMonth={dateRange?.from}
            selected={dateRange}
            onSelect={handleDateSelect}
            numberOfMonths={2}
            className="rounded-lg border shadow-sm w-full"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default DatePicker;
