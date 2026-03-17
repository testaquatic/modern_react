import { useCallback, type MouseEvent } from "react";

export default function EventArgs2() {
  const current = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    const targetButton =
      e.target instanceof HTMLButtonElement ? e.target : null;
    const type = targetButton?.dataset.type;
    const d = new Date();

    if (targetButton === null) {
      console.log("targetButton is undefined");
      return;
    }

    switch (type) {
      case "date":
        console.log(`${targetButton.id}: ${d.toLocaleDateString()}`);
        break;
      case "time":
        console.log(`${targetButton.id}: ${d.toLocaleTimeString()}`);
        break;
      case "datetime":
        console.log(`${targetButton.id}: ${d.toLocaleString()}`);
        break;
      default:
        console.log(`type is ${type}`);
        break;
    }
  }, []);

  return (
    <div>
      <button id="dt" data-type="datetime" onClick={current}>
        현재 날짜 및 시각
      </button>
      <button id="date" data-type="date" onClick={current}>
        현재 날짜
      </button>
      <button id="time" data-type="time" onClick={current}>
        현재 시각
      </button>
    </div>
  );
}
