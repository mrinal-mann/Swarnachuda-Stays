import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BookingForm() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  return (
    <div className="relative z-20 -mt-20 container mx-auto px-4 md:px-12">
      <div className="bg-white dark:bg-card shadow-xl p-6 md:p-8 max-w-5xl mx-auto border border-border/50">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          
          {/* Check In */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Check In</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal h-12 rounded-none border-border",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Check Out */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Check Out</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal h-12 rounded-none border-border",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(new Date(date.getTime() + 86400000), "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date ? new Date(date.getTime() + 86400000) : undefined}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Guests</label>
            <Select>
              <SelectTrigger className="w-full h-12 rounded-none border-border">
                <SelectValue placeholder="2 Adults, 0 Children" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Adult</SelectItem>
                <SelectItem value="2">2 Adults</SelectItem>
                <SelectItem value="3">2 Adults, 1 Child</SelectItem>
                <SelectItem value="4">Family (2+2)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Button */}
          <Button className="w-full h-12 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-base font-medium tracking-wide">
            Check Availability
          </Button>

        </div>
      </div>
    </div>
  );
}