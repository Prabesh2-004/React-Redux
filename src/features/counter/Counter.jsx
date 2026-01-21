import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, incrementByAmount } from "./counterSlice";
import { useState } from "react";

const Counter = () => {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();
  const [amountIncrement, setAmountIncrement] = useState(0)

  const addAmount = Number(amountIncrement) || 0;

  return (
    <div className="text-center">
      <p>{count}</p>
      <div className="flex gap-5">
        <button className="p-3 px-5 border " onClick={() => dispatch(increment())} >+</button>
        <button className="p-3 px-5 border " onClick={() => dispatch(decrement())} >-</button>
        <button className="p-3 px-5 border " onClick={() => {dispatch(reset()), setAmountIncrement(0)}} >Reset</button>
      </div>
      <div>
        <input type="number" className="border" value={amountIncrement} onChange={(e) => setAmountIncrement(e.target.value)} />
        <button className="p-3 px-5 border" onClick={() => dispatch(incrementByAmount(addAmount))}>Add Amount</button>
      </div>
    </div>
  );
};

export default Counter;
