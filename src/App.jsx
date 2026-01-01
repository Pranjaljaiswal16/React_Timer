import { useEffect, useRef, useState } from "react";
import "./App.css";
import { toast } from "react-toastify";

const App = () => {
  const [time, settime] = useState(50);
  const [isActive, setisactive] = useState(false);
  const [isPause, setisPause] = useState(false);
  const intervalRef = useRef();

  const timerSet = () => {
    const min = String(Math.floor(time / 60)).padStart(2, "0");
    const sec = String(Math.floor(time % 60)).padStart(2, "0");

    return `${min}:${sec}`;
  };

  const handleStart = () => {
    setisactive(true);
    setisPause(false);
  };

  useEffect(() => {
    if (isActive && !isPause && time > 0) {
      intervalRef.current = setInterval(() => {
        settime((prev) => prev - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(intervalRef.current);
      setisactive(false);
      toast.error("Time is UP");
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPause, time]);

  const handlePause = () => {
    setisPause(!isPause);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setisactive(false);
    setisPause(false);
    settime(0);
  };

  return (
    <>
      <div className="countdown-timer">
        <h1>Counter Timmer</h1>
        <div className="timer-display">
          <input
            type=" number"
            placeholder="Enter in Minutes"
            onChange={(e) => settime(parseInt(e.target.value * 60))}
          />
          <div>{timerSet()}</div>
        </div>
        <div className="timer-controls">
          <button onClick={handleStart} disabled={isActive && !isPause}>
            Start
          </button>
          <button onClick={handlePause} disabled={!isActive}>
            {isPause ? "Resume" : "Pause"}
          </button>
          <button onClick={handleReset}>Reset</button>
        </div>
      </div>
    </>
  );
};

export default App;
