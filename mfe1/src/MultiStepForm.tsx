import React, { useReducer } from "react";


interface State {
  step: number;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  error: string;
}

type Action =
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "SET_FIELD"; field: string; value: string }
  | { type: "SET_ERROR"; error: string }
  | { type: "RESET" };

const initialState: State = {
  step: 1,
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  error: "",
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "NEXT_STEP":
      return { ...state, step: state.step + 1, error: "" };
    case "PREV_STEP":
      return { ...state, step: state.step - 1, error: "" };
    case "SET_FIELD":
      return { ...state, [action.field]: action.value, error: "" };
    case "SET_ERROR":
      return { ...state, error: action.error };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleNext = () => {
    if (state.step === 1 && !state.name) {
      dispatch({ type: "SET_ERROR", error: "Name is required" });
      return;
    }
    if (state.step === 2 && !state.email) {
      dispatch({ type: "SET_ERROR", error: "Email is required" });
      return;
    }
    if (state.step === 3 && (!state.password || state.password !== state.confirmPassword)) {
      dispatch({ type: "SET_ERROR", error: "Passwords must match and not be empty" });
      return;
    }
    dispatch({ type: "NEXT_STEP" });
  };

  const handlePrev = () => {
    dispatch({ type: "PREV_STEP" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_FIELD", field: e.target.name, value: e.target.value });
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2>Multi-Step Form</h2>
      {state.error && <div style={{ color: "red" }}>{state.error}</div>}
      {state.step === 1 && (
        <div>
          <label>Name: <input name="name" value={state.name} onChange={handleChange} /></label>
        </div>
      )}
      {state.step === 2 && (
        <div>
          <label>Email: <input name="email" value={state.email} onChange={handleChange} /></label>
        </div>
      )}
      {state.step === 3 && (
        <div>
          <label>Password: <input type="password" name="password" value={state.password} onChange={handleChange} /></label>
          <br />
          <label>Confirm Password: <input type="password" name="confirmPassword" value={state.confirmPassword} onChange={handleChange} /></label>
        </div>
      )}
      {state.step === 4 && (
        <div>
          <h3>Summary</h3>
          <div>Name: {state.name}</div>
          <div>Email: {state.email}</div>
          <button onClick={handleReset}>Reset</button>
        </div>
      )}
      <div style={{ marginTop: 20 }}>
        {state.step > 1 && state.step < 4 && <button onClick={handlePrev}>Back</button>}
        {state.step < 4 && <button onClick={handleNext} style={{ marginLeft: 8 }}>Next</button>}
      </div>
    </div>
  );
}
