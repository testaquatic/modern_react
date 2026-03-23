import { css, Global } from "@emotion/react";
import "./App.css";
import EmotionComp from "./component/EmotionComp";
import EmotionJsx from "./component/EmotionJsx";

const global = css({
  body: {
    backgroundColor: "yellow",
  },
});

function App() {
  return (
    <>
      <EmotionJsx />
      <EmotionComp />
      <Global styles={global} />
    </>
  );
}

export default App;
