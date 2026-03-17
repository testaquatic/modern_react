import "./App.css";
import EventKey from "./component/EvenKey";
import EventArgs from "./component/EventArgs";
import EventArgs2 from "./component/EventArgs2";
import EventOnce from "./component/EventOnce";
import EventPassive from "./component/EventPassive";
import EventPropagation from "./component/EventPropagation";

function App() {
  return (
    <>
      <EventKey />
      <EventArgs />
      <EventArgs2 />
      <EventPropagation />
      <EventOnce />
      <EventPassive />
    </>
  );
}

export default App;
