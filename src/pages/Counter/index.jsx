import { useState, useCallback } from "react";
import CounterA from "./CounterA";
import CounterB from "./CounterB";

function Counter() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // useCallback với dependency []
  const increaseA = useCallback(() => {
    setCountA((prev) => prev + 1);
  }, []);

  const increaseB = useCallback(() => {
    setCountB((prev) => prev + 1);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center gap-8 bg-gray-100 p-10">
      <h1 className="text-3xl font-bold">React Memo + useCallback Demo</h1>

      <div className="flex gap-10">
        <CounterA count={countA} onIncrease={increaseA} />
        <CounterB count={countB} onIncrease={increaseB} />
      </div>
    </div>
  );
}

export default Counter;
