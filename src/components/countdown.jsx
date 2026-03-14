import { useEffect, useState } from "react";

function Countdown() {
  const targetDate = new Date("March 24, 2026 18:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(targetDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div className="countdown">
      <h2>Countdown to the Celebration</h2>

      <div className="timer">
        <div>
          <h3>{days}</h3>
          <p>Days</p>
        </div>

        <div>
          <h3>{hours}</h3>
          <p>Hours</p>
        </div>

        <div>
          <h3>{minutes}</h3>
          <p>Minutes</p>
        </div>

        <div>
          <h3>{seconds}</h3>
          <p>Seconds</p>
        </div>
      </div>
    </div>
  );
}

export default Countdown;