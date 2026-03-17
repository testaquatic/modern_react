import { useCallback, useState, type MouseEvent } from "react";
import "./EventCompare.css";

export default function EventCompare() {
  const [result, setResult] = useState("");

  const handleIn = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      setResult((r) =>
        e.target instanceof HTMLDivElement
          ? `${r}Enter: ${e.target.id}<br />`
          : r,
      );
    },
    [setResult],
  );
  const handleOut = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      setResult((r) =>
        e.target instanceof HTMLDivElement
          ? `${r}Leave: ${e.target?.id}<br />`
          : r,
      );
    },
    [setResult],
  );

  return (
    <>
      <div id="outer" onMouseOver={handleIn} onMouseOut={handleOut}>
        외부 (outer)
        <p id="inner">내부 (inner)</p>
      </div>
      <div dangerouslySetInnerHTML={{ __html: result }}></div>
    </>
  );
}
