"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { mockServices } from "@/lib/data";
import { ArrowLeft, CheckCircle2, CreditCard } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Logo } from "@/components/icons/logo";

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

type Service = typeof mockServices[0];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep(2);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep(3);
  };

  const goBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
       <Link href="/" className="flex items-center gap-2 font-semibold mb-8">
        <Logo className="h-8 w-8 text-primary" />
        <span className="text-xl font-headline">AppointEasy Demo Booking</span>
      </Link>
      <Card className="w-full max-w-2xl">
        <CardHeader>
          {step > 1 && (
            <Button variant="ghost" size="sm" className="absolute top-4 left-4" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}
          <CardTitle className="text-center font-headline">
            {step === 1 && "Select a Service"}
            {step === 2 && `Select a Date & Time for ${selectedService?.name}`}
            {step === 3 && "Your Details & Payment"}
            {step === 4 && "Booking Confirmed!"}
          </CardTitle>
          <CardDescription className="text-center">
            {step === 1 && "Choose one of our premium services to get started."}
            {step === 2 && "Pick a date and time that works for you."}
            {step === 3 && "Please provide your details and complete the payment."}
            {step === 4 && "Thank you! Your appointment is confirmed."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockServices.map((service) => (
                <Card key={service.id} className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleServiceSelect(service)}>
                  <CardHeader>
                    <CardTitle className="text-base">{service.name}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold">${service.price.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">{service.duration} min</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                />
              </div>
              <RadioGroup
                onValueChange={handleTimeSelect}
                className="grid grid-cols-2 gap-2"
                aria-label="Select a time"
              >
                {timeSlots.map((time) => (
                  <Label key={time} htmlFor={time} className={cn(
                    "rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground",
                    selectedTime === time && "border-primary"
                  )}>
                    <RadioGroupItem value={time} id={time} className="sr-only" />
                    {time}
                  </Label>
                ))}
              </RadioGroup>
            </div>
          )}

          {step === 3 && (
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(4); }}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="(123) 456-7890" required />
              </div>
              <div className="space-y-2 pt-4">
                <Label>Payment Details</Label>
                <div className="flex items-center p-4 border rounded-md bg-secondary">
                  <CreditCard className="h-6 w-6 mr-4 text-muted-foreground" />
                  <p className="text-muted-foreground">Secure Stripe payment form would be here.</p>
                </div>
              </div>
              <Button type="submit" className="w-full">
                Pay ${selectedService?.price.toFixed(2)} & Book Appointment
              </Button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center flex flex-col items-center gap-4">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">Thank You, your booking is complete!</h3>
                <p className="text-muted-foreground">A confirmation email has been sent to you.</p>
              </div>
              <Card className="text-left w-full max-w-md">
                <CardHeader>
                  <CardTitle>Appointment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p><strong>Service:</strong> {selectedService?.name}</p>
                  <p><strong>Date:</strong> {selectedDate && new Date(selectedDate).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {selectedTime}</p>
                </CardContent>
              </Card>
              <Button asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
