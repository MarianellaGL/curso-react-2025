import { useState } from "react";

export const Ejemplo = () => {
  const title = "REACT COUNTER";
  const [count, setCount] = useState(10);

  const handleCount = (operator) => {
    if (operator === "-" && count > 0) {
      //en unn inicio vale 10 - 1 = 9
      setCount(count - 1);
    }
    if (operator === "+") {
      //en un inicio count vale 10 (+1) = 11
      setCount(count + 1);
    }
  };

  return (
    <div className="container">
      <h1> {title.toUpperCase()}</h1>
      <div className="counter-buttons">
        <button onClick={() => handleCount("+")}>+</button>
        <p>{count}</p>
        <button onClick={() => handleCount("-")}>-</button>
      </div>
    </div>
  );
};
