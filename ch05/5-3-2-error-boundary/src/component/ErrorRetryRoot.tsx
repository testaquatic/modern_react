import { ErrorBoundary } from "react-error-boundary";
import ErrorRetryThrow from "./ErrorRetryThrow";
import { useCallback } from "react";
import { ErrorFallback } from "./ErrorFallBack";

export default function ErrorRetryRoot() {
  const handleReset = useCallback(() => {
    console.log("Retry!!!");
  }, []);

  return (
    <>
      <h3>Error Boundary의 기본</h3>
      <ErrorBoundary
        onReset={handleReset}
        FallbackComponent={useCallback(ErrorFallback, [])}
      >
        <ErrorRetryThrow />
      </ErrorBoundary>
    </>
  );
}
