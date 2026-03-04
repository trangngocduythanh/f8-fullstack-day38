import { memo } from "react";
import PropTypes from "prop-types";

const CounterB = ({ count, onIncrease }) => {
  console.log("CounterB render");

  return (
    <div className="w-60 rounded-2xl bg-white p-6 text-center shadow-lg">
      <h2 className="mb-4 text-xl font-semibold">Count B is {count}</h2>

      <button
        onClick={onIncrease}
        className="rounded-lg bg-green-500 px-4 py-2 text-white transition hover:bg-green-600"
      >
        Increase Count B
      </button>
    </div>
  );
};

CounterB.propTypes = {
  count: PropTypes.number.isRequired,
  onIncrease: PropTypes.func.isRequired,
};

export default memo(CounterB);
