import React, { useReducer } from "react";
import { counterReducer, initialCounterState } from "./CounterReducer";

const ReducerCounter = () => {
  const [state, dispatch] = useReducer(counterReducer, initialCounterState);
  const handleOnClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.dataset.increment !== undefined) {
      dispatch({ type: "increment" });
    } else if (target.dataset.decrement !== undefined) {
      dispatch({ type: "decrement" });
    }
  };
  return (
    <div onClick={handleOnClick}>
      <div>{`COUNTER : ${state.count}`}</div>
      <div data-increment>+</div>
      <div data-decrement>-</div>
    </div>
  );
};

export default ReducerCounter;
