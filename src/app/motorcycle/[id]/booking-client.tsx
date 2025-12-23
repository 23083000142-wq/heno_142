"use client";

import { useState } from "react";
import Image from "next/image";
import { addDays, format, differenceInCalendarDays } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle, DollarSign, Zap } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Motorcycle } from "@/app/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export function MotorcycleBookingClient({
  motorcycle,
}: {
  motorcycle: Motorcycle;
}) {
  const { toast } = useToast();
  const router = useRouter();
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });

  const rentalDays =
    date?.from && date?.to
      ? differenceInCalendarDays(date.to, date.from) + 1
      : 0;
  const totalCost = rentalDays * motorcycle.pricePerDay;

  const handleBooking = () => {
    toast({
        title: "Booking Confirmed!",
        description: `You have successfully rented the ${motorcycle.name}.`,
    });
    router.push('/history');
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      <div className="flex flex-col gap-4">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
            <Image
                src={motorcycle.image.imageUrl}
                alt={motorcycle.name}
                fill
                className="object-cover"
                data-ai-hint={motorcycle.image.imageHint}
            />
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Features</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    {motorcycle.features.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                           <Zap className="h-4 w-4 text-primary" />
                           {feature}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <Badge variant="secondary" className="w-fit">{motorcycle.type}</Badge>
        <h1 className="text-4xl font-bold font-headline">{motorcycle.name}</h1>
        <p className="text-muted-foreground">{motorcycle.description}</p>
        
        <Card>
            <CardHeader>
                <CardTitle>Book Your Ride</CardTitle>
                <CardDescription>Select your rental dates to calculate the total cost.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <p className="font-medium mb-2">Rental Dates</p>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            id="date"
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                            date.to ? (
                                <>
                                {format(date.from, "LLL dd, y")} -{" "}
                                {format(date.to, "LLL dd, y")}
                                </>
                            ) : (
                                format(date.from, "LLL dd, y")
                            )
                            ) : (
                            <span>Pick a date</span>
                            )}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={date?.from}
                            selected={date}
                            onSelect={setDate}
                            numberOfMonths={2}
                            disabled={{ before: new Date() }}
                        />
                        </PopoverContent>
                    </Popover>
                </div>
                 <div className="flex justify-between items-center text-lg font-semibold pt-4 border-t">
                    <p>Total Cost</p>
                    <div className="flex items-center text-primary">
                        <DollarSign className="h-5 w-5 mr-1" />
                        <span>{totalCost.toFixed(2)}</span>
                        {rentalDays > 0 && <span className="text-sm font-normal text-muted-foreground ml-2">({rentalDays} days)</span>}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full font-semibold" size="lg" onClick={handleBooking} disabled={motorcycle.status === 'Rented' || rentalDays <= 0}>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {motorcycle.status === 'Rented' ? 'Currently Rented' : 'Confirm Rental'}
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
