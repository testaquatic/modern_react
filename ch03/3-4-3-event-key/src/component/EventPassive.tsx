import { useCallback, useEffect, useRef } from "react";
import "./EventPassive.css";

export default function EventPassive() {
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
  }, []);
  const divRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const div = divRef.current;
    if (div) {
      div.addEventListener("wheel", handleWheel, {
        passive: false,
      });
    }

    return () => {
      div?.removeEventListener("wheel", handleWheel);
    };
  });

  return (
    <div ref={divRef} className="box">
      예를 들어 Wheel 이벤트를 핸들러에서...
    </div>
  );
}
