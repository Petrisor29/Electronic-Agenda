import { useState } from "react";
import { AppHeader } from "../app-header";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { useEvents, useCreateEvent, useDeleteEvent } from "@/hooks/use-data";
import { format, isSameDay } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEventSchema, type InsertEvent } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plus, Clock, Trash2 } from "lucide-react";

export function CalendarApp() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  
  const { data: events, isLoading } = useEvents();
  const createEvent = useCreateEvent();
  const deleteEvent = useDeleteEvent();

  const form = useForm<InsertEvent>({
    resolver: zodResolver(insertEventSchema),
    defaultValues: {
      title: "",
      description: "",
      date: new Date(),
    }
  });

  const handleDayClick = (day: Date) => {
    setDate(day);
    form.setValue("date", day);
  };

  const onSubmit = (data: InsertEvent) => {
    createEvent.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
        // Keep the selected date
        form.setValue("date", date || new Date());
      }
    });
  };

  const selectedDateEvents = events?.filter(event => 
    date && isSameDay(new Date(event.date), date)
  );

  return (
    <div className="h-full flex flex-col">
      <AppHeader 
        title="Calendar" 
        description="Schedule appointments and manage your time."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Card className="border-0 shadow-lg shadow-black/5 flex-1">
            <CardContent className="p-6 h-full flex flex-col justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                onDayClick={handleDayClick}
                className="rounded-md border mx-auto w-full max-w-2xl"
                classNames={{
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-accent text-accent-foreground font-bold",
                  head_cell: "text-muted-foreground font-normal text-sm uppercase tracking-wider py-4",
                  cell: "h-14 w-14 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                  day: "h-14 w-14 p-0 font-normal aria-selected:opacity-100 hover:bg-accent rounded-md transition-colors",
                }}
                modifiers={{
                  hasEvent: (d) => events?.some(e => isSameDay(new Date(e.date), d)) || false
                }}
                modifiersStyles={{
                  hasEvent: { fontWeight: 'bold', textDecoration: 'underline', textDecorationColor: 'var(--primary)' }
                }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4 flex flex-col h-full bg-white rounded-xl border border-border shadow-sm">
          <div className="p-4 border-b border-border bg-slate-50/50 rounded-t-xl flex justify-between items-center">
            <h3 className="font-semibold text-lg">
              {date ? format(date, "MMMM d, yyyy") : "Select a date"}
            </h3>
            
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="h-8 w-8 p-0 rounded-full" disabled={!date}>
                  <Plus className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Event: {date ? format(date, "MMMM d") : ""}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Event Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Team Meeting" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Details about the event..." {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={createEvent.isPending}>
                      {createEvent.isPending ? "Creating..." : "Create Event"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="p-4 flex-1 overflow-y-auto space-y-3">
            {!date ? (
              <div className="text-center py-10 text-muted-foreground text-sm">
                Select a date to view events
              </div>
            ) : selectedDateEvents?.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">
                No events scheduled for this day
              </div>
            ) : (
              selectedDateEvents?.map((event) => (
                <div key={event.id} className="p-3 rounded-lg border border-border bg-card hover:bg-accent/30 transition-colors group relative">
                  <div className="flex items-start gap-3 pr-6">
                    <div className="mt-1 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <div>
                      <h4 className="font-medium text-sm text-foreground">{event.title}</h4>
                      {event.description && (
                        <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
                      )}
                      <div className="flex items-center gap-1 mt-2 text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                        <Clock className="w-3 h-3" />
                        ALL DAY
                      </div>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteEvent.mutate(event.id)}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
