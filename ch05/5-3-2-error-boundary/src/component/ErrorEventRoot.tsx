import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
import ErrorEvent from "./ErrorEvent";
import { useCallback } from "react";

export default function ErrorEventRoot() {
  const handleFallback = useCallback(
    ({ error, resetErrorBoundary }: FallbackProps) => {
      const handleClick = () => {
        resetErrorBoundary();
      };

      return (
        <div>
          <h4>다음 오류가 발생했습니다.</h4>
          <p>
            {error instanceof Error
              ? error.message
              : "알 수 없는 오류가 발생했다."}
          </p>
          <button type="button" onClick={handleClick}>
            Retry
          </button>
        </div>
      );
    },
    [],
  );

  const handleReset = useCallback(() => {
    console.log("Retry!!!");
  }, []);

  return (
    <>
      <h3>Error Boundary의 기본</h3>
      <ErrorBoundary onReset={handleReset} fallbackRender={handleFallback}>
        <ErrorEvent />
      </ErrorBoundary>
    </>
  );
  ``;
}
