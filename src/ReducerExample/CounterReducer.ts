export interface CounterState {
  count: number;
}

export interface CounterAction {
  type: "increment" | "decrement";
}

export const initialCounterState: CounterState = {
  count: 0,
};

export const counterReducer = (state: CounterState, action: CounterAction) => {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "decrement":
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
};
