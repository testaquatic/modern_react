import { Profiler } from "react";

export default function ProfilerBasic() {
  const handleMeasure = (
    id: string,
    phase: string,
    actualDuration: number,
    baseDuration: number,
    startTime: number,
    endTime: number,
  ) => {
    console.log("id", id);
    console.log("phase", phase);
    console.log("actualDuration", actualDuration);
    console.log("baseDuration", baseDuration);
    console.log("startTime", startTime);
    console.log("endTime", endTime);
  };

  return (
    <>
      <Profiler id="heavy" onRender={handleMeasure}>
        
      </Profiler>
    </>
  );
}
