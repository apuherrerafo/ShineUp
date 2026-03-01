"use client";

import * as React from "react";
import { format } from "date-fns";
import { Zap, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SERVICE_LABELS: Record<string, string> = {
  airbnb: "Airbnb Turnover",
  residential: "Residential Cleaning",
  deep: "Deep Cleaning",
  move: "Move In / Out",
  construction: "Post-Construction",
};

const AREA_LABELS: Record<string, string> = {
  "short-north": "Short North",
  "german-village": "German Village",
  dublin: "Dublin",
  "upper-arlington": "Upper Arlington",
  other: "Other Area",
};

type BookingWidgetProps = {
  /** When true, no outer glass panel (e.g. inside Hero's panel) */
  embedded?: boolean;
  /** When true, Confirm opens a dialog on the same page instead of linking to /booking */
  onConfirmStay?: boolean;
  /** When "hero", styles for use over video (glass, light text) */
  variant?: "default" | "hero";
};

const triggerBase = "h-14 w-full rounded-xl font-bold focus:ring-2 focus:ring-primary";
const triggerDefault = "border border-border bg-card text-foreground";
const triggerHero = "border border-white/20 bg-white/10 text-white placeholder:text-white/60 backdrop-blur-md";

export function BookingWidget({ embedded, onConfirmStay, variant = "default" }: BookingWidgetProps) {
  const isHero = variant === "hero";
  const [date, setDate] = React.useState<Date>();
  const [service, setService] = React.useState<string>("");
  const [area, setArea] = React.useState<string>("");
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");

  const canConfirm = service && area && date;

  const handleConfirmClick = () => {
    if (!canConfirm) return;
    if (onConfirmStay) {
      setConfirmOpen(true);
      setSubmitted(false);
    }
  };

  const handleRequestBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setPhone("");
    setTimeout(() => setConfirmOpen(false), 2500);
  };

  const content = (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:items-end">
        <div className="space-y-2">
          <label className={cn("text-[10px] font-black uppercase tracking-widest ml-1 block", isHero ? "text-white/90" : "text-primary/50")}>
            Service
          </label>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger className={cn(triggerBase, isHero ? triggerHero : triggerDefault, "rounded-xl")}>
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl">
              <SelectItem value="airbnb">Airbnb Turnover</SelectItem>
              <SelectItem value="residential">Residential Cleaning</SelectItem>
              <SelectItem value="deep">Deep Cleaning</SelectItem>
              <SelectItem value="move">Move In / Out</SelectItem>
              <SelectItem value="construction">Post-Construction</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className={cn("text-[10px] font-black uppercase tracking-widest ml-1 block", isHero ? "text-white/90" : "text-primary/50")}>
            Area
          </label>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger className={cn(triggerBase, isHero ? triggerHero : triggerDefault, "rounded-xl")}>
              <SelectValue placeholder="Select area" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl">
              <SelectItem value="short-north">Short North</SelectItem>
              <SelectItem value="german-village">German Village</SelectItem>
              <SelectItem value="dublin">Dublin</SelectItem>
              <SelectItem value="upper-arlington">Upper Arlington</SelectItem>
              <SelectItem value="other">Other Area</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className={cn("text-[10px] font-black uppercase tracking-widest ml-1 block", isHero ? "text-white/90" : "text-primary/50")}>
            Date
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  triggerBase,
                  "justify-start text-left text-base rounded-xl",
                  isHero ? triggerHero : triggerDefault,
                  !date && (isHero ? "text-white/60" : "text-muted-foreground")
                )}
              >
                {date ? format(date, "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto rounded-2xl p-0 shadow-xl" align="start">
              <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>
        </div>

        {onConfirmStay ? (
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl bg-primary text-primary-foreground font-black text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            onClick={handleConfirmClick}
            disabled={!canConfirm}
          >
            Check availability
            <Zap className="h-5 w-5" />
          </Button>
        ) : (
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl bg-primary text-primary-foreground font-black text-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3"
            asChild
          >
            <a href="/booking">
              Confirm Booking
              <Zap className="h-5 w-5" />
            </a>
          </Button>
        )}
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Confirm your request
            </DialogTitle>
            <DialogDescription>
              We&apos;ll confirm availability and send you a quote. No payment until you approve.
            </DialogDescription>
          </DialogHeader>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
              <div className="rounded-full bg-primary/10 p-4">
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </div>
              <p className="font-semibold text-foreground">
                Request received. We&apos;ll contact you shortly.
              </p>
              <p className="text-sm text-muted-foreground">
                Service: {SERVICE_LABELS[service] || service} · {AREA_LABELS[area] || area} · {date ? format(date, "PPP") : ""}
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-muted/50 border border-border p-4 space-y-1 text-sm">
                <p><span className="text-muted-foreground">Service:</span> {SERVICE_LABELS[service] || service}</p>
                <p><span className="text-muted-foreground">Area:</span> {AREA_LABELS[area] || area}</p>
                <p><span className="text-muted-foreground">Date:</span> {date ? format(date, "PPP") : "—"}</p>
              </div>
              <form onSubmit={handleRequestBooking} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="booking-name" className="text-sm font-medium text-foreground">Name</label>
                  <Input
                    id="booking-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="booking-email" className="text-sm font-medium text-foreground">Email</label>
                  <Input
                    id="booking-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-xl h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="booking-phone" className="text-sm font-medium text-foreground">Phone</label>
                  <Input
                    id="booking-phone"
                    type="tel"
                    placeholder="(614) 555-1234"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="rounded-xl h-12"
                    required
                  />
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button type="button" variant="outline" onClick={() => setConfirmOpen(false)}>
                    Back
                  </Button>
                  <Button type="submit" className="btn-primary">
                    Request booking
                  </Button>
                </DialogFooter>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );

  if (embedded) return content;
  return (
    <div className={cn("glass-panel w-full p-5 lg:p-6")}>
      {content}
    </div>
  );
}
