import { useCallback, type MouseEvent } from "react";

export default function EventObj() {
  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => console.log(e),
    [],
  );

  return <button onClick={handleClick}>클릭</button>;
}
