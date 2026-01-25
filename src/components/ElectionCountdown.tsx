"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Election date for Nepal 2082 (approximate - adjust as needed)
const ELECTION_DATE = new Date("2026-03-05T00:00:00");

const calculateTimeLeft = (): TimeLeft => {
  const difference = +ELECTION_DATE - +new Date();

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
};

const ElectionCountdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-8 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calendar className="h-6 w-6" />
            <span className="text-sm font-medium uppercase tracking-wider opacity-80">
              Countdown to Election 2082
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4 md:gap-8 mb-6">
            {timeBlocks.map((block) => (
              <div key={block.label} className="text-center">
                <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4 md:p-6 mb-2">
                  <span className="text-3xl md:text-5xl font-bold font-serif">
                    {String(block.value).padStart(2, "0")}
                  </span>
                </div>
                <span className="text-xs md:text-sm uppercase tracking-wider opacity-80">
                  {block.label}
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm opacity-80 flex items-center justify-center gap-2">
            <Clock className="h-4 w-4" />
            Every vote counts. Make yours informed.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ElectionCountdown;
