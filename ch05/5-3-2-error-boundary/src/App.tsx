import "./App.css";
import ErrorEventRoot from "./component/ErrorEventRoot";
import ErrorRetryRoot from "./component/ErrorRetryRoot";
import ErrorRoot from "./component/ErrorRoot";

function App() {
  return (
    <>
      <ErrorRoot />
      <ErrorRetryRoot />
      <ErrorEventRoot />
    </>
  );
}

export default App;
