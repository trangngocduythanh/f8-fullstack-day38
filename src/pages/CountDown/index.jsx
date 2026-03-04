import { useEffect, useRef, useState } from "react";

function CountDown() {
  const [count, setCount] = useState(10);
  const intervalRef = useRef(null);

  const startCountdown = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startCountdown();

    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  const handleReset = () => {
    setCount(10);
    startCountdown();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-100">
      <h1 className="text-4xl font-bold">Count is {count}</h1>

      <button
        onClick={handleReset}
        className="rounded-lg bg-blue-500 px-6 py-2 text-white transition hover:bg-blue-600"
      >
        Reset
      </button>
    </div>
  );
}

export default CountDown;
