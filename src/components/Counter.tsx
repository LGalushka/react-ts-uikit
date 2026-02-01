import { useState } from "react";

type CounterProps = {
  initialCount: number;
  onCountChange: (newCount: number) => void;
}

const Counter = ({ initialCount, onCountChange}: CounterProps) => {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    const newCount = count + 1;
    setCount(newCount)
    onCountChange(newCount)
  };
  
  
  return (
    <button onClick={handleClick}>{count}</button>
  );
};

export default Counter;