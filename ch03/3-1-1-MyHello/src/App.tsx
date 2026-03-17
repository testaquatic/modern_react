import EventBasic from "./pages/EventBasic";
import MyHello from "./pages/MyHello";
import StateBasic from "./pages/StateBasic";

export default function App() {
  return (
    <>
      <MyHello myName="홍길동" />
      <EventBasic />
      <StateBasic init={0} />
    </>
  );
}
