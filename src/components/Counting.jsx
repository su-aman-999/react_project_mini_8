import { useSelector, useDispatch } from "react-redux";
import { Increament, Decreament, Reset } from "../slices/Slice1";

function Counting() {
  const count = useSelector((state) => state.slice1.count);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Conuter is: {count}</h1>
      <button className="counter" onClick={() => dispatch(Increament())}>
        Increamemt
      </button>
      <button className="counter" onClick={() => dispatch(Decreament())}>
        Decreament
      </button>
      <button className="counter" onClick={() => dispatch(Reset())}>
        Reset
      </button>
    </div>
  );
}

export default Counting;
