import type { FallbackProps } from "react-error-boundary";

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const handleClick = () => {
    resetErrorBoundary();
  };

  return (
    <div>
      <h4>다음 오류가 발생했습니다.</h4>
      <p>
        {error instanceof Error ? error.message : "알 수 없는 오류가 발생했다."}
      </p>
      <button type="button" onClick={handleClick}>
        Retry
      </button>
    </div>
  );
}
