import { useCallback, type MouseEvent } from "react";
import "./EventPropagation.css";

export default function EventPropagation() {
  const handleParent = useCallback(() => alert("#parent run..."), []);
  const handleMy = useCallback(() => alert("#my run..."), []);
  const handleChild = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert("#child run...");
  }, []);

  return (
    <div id="parent" onClick={handleParent}>
      부모 요소
      <div id="my" onClick={handleMy}>
        현재 요소
        <a id="child" href="https://wikibook.co.kr/" onClick={handleChild}>
          자식 요소
        </a>
      </div>
    </div>
  );
}
