import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import QueryBasic from "./QueryBasic";
import { Suspense, useMemo } from "react";
import { ErrorBoundary } from "react-error-boundary";
import QuerySuspense from "./QuerySuspense";

function App() {
  const queryClient = useMemo(() => new QueryClient(), []);

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <QueryBasic />
      </QueryClientProvider>
      <Suspense fallback={<p>Loading...</p>}>
        <ErrorBoundary fallback={<div>오류가 발생했습니다</div>}>
          <QueryClientProvider client={queryClient}>
            <QuerySuspense />
          </QueryClientProvider>
        </ErrorBoundary>
      </Suspense>
    </>
  );
}

export default App;
