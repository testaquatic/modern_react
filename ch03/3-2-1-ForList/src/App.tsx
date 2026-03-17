import "./App.css";
import ForFilter from "./component/ForFilter";
import ForList from "./component/ForList";
import ForNest from "./component/ForNest";
import ForSort from "./component/ForSort";
import books from "./data/books";

function App() {
  return (
    <>
      <ForList src={books} />
      <ForNest src={books} />
      <ForFilter src={books} />
      <ForSort src={books} />
    </>
  );
}

export default App;
