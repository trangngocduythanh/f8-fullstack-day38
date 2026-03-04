import { memo } from "react";
import PropTypes from "prop-types";

const CounterA = ({ count, onIncrease }) => {
  console.log("CounterA render");

  return (
    <div className="w-60 rounded-2xl bg-white p-6 text-center shadow-lg">
      <h2 className="mb-4 text-xl font-semibold">Count A is {count}</h2>

      <button
        onClick={onIncrease}
        className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
      >
        Increase Count A
      </button>
    </div>
  );
};

CounterA.propTypes = {
  count: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
};

export default memo(CounterA);
