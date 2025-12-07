import { createStore } from "redux";
const initialState = { counter: 0, visible: true };
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case "Increment":
      return { ...state, counter: state.counter + 1 };
    case "Decrement":
      return { ...state, counter: state.counter - 1 };
    case "IncrementByValue":
      return { ...state, counter: state.counter + action.incrementValue };
    case "Toggle":
      return { ...state, visible: !state.visible };
    default:
      return state;
  }
}
export const store = createStore(counterReducer);
