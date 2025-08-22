import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import "./Counter.css";

const Counter = ({ title }) => {
  const [count, setCount] = useState(10);

  const [isTrue, setIsTrue] = useState(false);

  const handleCount = (operator) => {
    if (operator === "-" && count > 0) {
      setCount(count - 1);
    }
    if (operator === "+") {
      setCount(count + 1);
    }
  };

  console.log(count);
  //esto es VOID

  console.log(isTrue);

  useEffect(() => {
    if (!isTrue) return;

    alert("HOLAAAAAAAAAAAAAAAAAAA");
  }, [isTrue]);

  return (
    <div className="container">
      <Typography variant="h6" sx={{ color: "violet" }}>
        {title.toUpperCase()}
      </Typography>
      <div className="counter-buttons" style={{ backgroundColor: "white" }}>
        <Button variant="outlined" onClick={() => handleCount("+")}>
          +
        </Button>
        <p>{count}</p>
        <Button variant="outlined" onClick={() => handleCount("-")}>
          -
        </Button>
        <Button variant="contained" onClick={() => setIsTrue((prev) => !prev)}>
          {isTrue.toString()}
        </Button>
      </div>
    </div>
  );
};

export default Counter;
