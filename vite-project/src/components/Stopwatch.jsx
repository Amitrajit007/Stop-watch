import React, { useState, useRef, useEffect } from "react";

export default function Stopwatch() {
  const [isActive, setIsActive] = useState(false);
  const [difference, setDifference] = useState(0);
  const startTime = useRef(0);
  const Id = useRef(null);

  useEffect(() => {
    if (isActive) {
      Id.current = setInterval(() => {
        setDifference(Date.now() - startTime.current);
      }, 100);
    }
    return () => {
      clearInterval(Id.current);
    };
  }, [isActive]);

  function start() {
    setIsActive(true);
    startTime.current = Date.now() - difference;
  }
  function stop() {
    setIsActive(false);
  }
  function reset() {
    setIsActive(false);

    setDifference(0);
  }
  function render() {
    let hours = Math.floor(difference / (1000 * 3600));
    let minutes = Math.floor((difference / (1000 * 60)) % 60);
    let seconds = Math.floor((difference / 1000) % 60);
    let miliseconds = Math.floor((difference % 1000) / 10);

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    miliseconds = String(miliseconds).padStart(2, "0");
    return `${minutes} : ${seconds} : ${miliseconds}`;
  }

  return (
    <div className="p-4 sm:p-10 AllCol border-2 border-white max-w-md mx-auto">
      {/* Timer Display */}
      <section className="bg-blue-300 p-4 sm:p-6 rounded-2xl flex justify-center w-fit">
        <p className="text-black text-2xl sm:text-4xl font-mono">{render()}</p>
      </section>

      {/* Buttons */}
      <section className="flex flex-wrap gap-2 mt-4 justify-center">
        <button
          className="BTN flex-1 sm:flex-auto min-w-[80px] active:scale-95 hover:!bg-blue-700"
          onClick={start}
        >
          Start
        </button>
        <button
          className="BTN flex-1 sm:flex-auto min-w-[80px] active:scale-95 hover:!bg-blue-700"
          onClick={reset}
        >
          Reset
        </button>
        <button
          className="BTN flex-1 sm:flex-auto min-w-[80px] active:scale-95 hover:!bg-blue-700"
          onClick={stop}
        >
          Stop
        </button>
      </section>
    </div>
  );
}
