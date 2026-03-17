import { useCallback } from "react";

export type StateCounterProps = {
  step: number;
  onUpdate: (step: number) => void;
};

export default function StateCounter({ step, onUpdate }: StateCounterProps) {
  const handleClick = useCallback(() => onUpdate(step), [step, onUpdate]);

  return (
    <button className="cnt" onClick={handleClick}>
      <span>{step}</span>
    </button>
  );
}
