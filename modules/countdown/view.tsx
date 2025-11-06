"use client";

import { useEffect, useState } from "react";
import { CountdownData } from "./schema";

export function CountdownView({ data }: { data: unknown }) {
  const countdown = data as CountdownData;
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date(countdown.targetDate).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [countdown.targetDate]);

  const formatTime = (value: number) => {
    return value.toString().padStart(2, "0");
  };

  return (
    <section className="section-spacing container-custom">
      <div className="mx-auto max-w-2xl text-center">
        {countdown.heading && (
          <h2 className="mb-6 text-3xl font-bold">{countdown.heading}</h2>
        )}
        {countdown.description && (
          <p className="mb-8 text-muted-foreground">{countdown.description}</p>
        )}
        <div className="grid grid-cols-4 gap-4">
          {countdown.showDays && (
            <div className="rounded-lg border bg-card p-4">
              <div className="text-3xl font-bold">{formatTime(timeLeft.days)}</div>
              <div className="text-sm text-muted-foreground">Jours</div>
            </div>
          )}
          {countdown.showHours && (
            <div className="rounded-lg border bg-card p-4">
              <div className="text-3xl font-bold">{formatTime(timeLeft.hours)}</div>
              <div className="text-sm text-muted-foreground">Heures</div>
            </div>
          )}
          {countdown.showMinutes && (
            <div className="rounded-lg border bg-card p-4">
              <div className="text-3xl font-bold">{formatTime(timeLeft.minutes)}</div>
              <div className="text-sm text-muted-foreground">Minutes</div>
            </div>
          )}
          {countdown.showSeconds && (
            <div className="rounded-lg border bg-card p-4">
              <div className="text-3xl font-bold">{formatTime(timeLeft.seconds)}</div>
              <div className="text-sm text-muted-foreground">Secondes</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

