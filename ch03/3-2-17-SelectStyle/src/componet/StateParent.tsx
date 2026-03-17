import { useState } from "react";
import StateCounter from "./StateCounter";

export default function StateParent() {
  const [count, setCount] = useState(0);
  const update = (step: number) => setCount((c: number) => c + step);

  return (
    <>
      <p>총 개수: {count}</p>
      <StateCounter step={1} onUpdate={update} />
      <StateCounter step={5} onUpdate={update} />
      <StateCounter step={-1} onUpdate={update} />
    </>
  );
}
