import "./App.css";
import EventCompare from "./component/EventCompare";
import EventError from "./component/EventError";
import EventMouse from "./component/EventMouse";
import EventObj from "./component/EventObj";
import EventPoint from "./component/EventPoint";

function App() {
  return (
    <>
      <EventMouse
        alt="로고 이미지"
        beforeSrc="https://www.web-deli.com/image/linkbanner_l.gif"
        afterSrc="https://www.web-deli.com/image/home_chara.gif"
      />
      <EventCompare />
      <EventError src="/wings.jpg" alt="샘플 이미지" />
      <EventObj />
      <EventPoint />
    </>
  );
}

export default App;
