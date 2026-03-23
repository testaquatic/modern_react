import "./App.css";
import StyledCommon from "./component/StyledCommon";
import StyledComp from "./component/StyledComp";
import { MyButton, MyStyledButton } from "./component/StyledComp2";
import GlobalStyle from "./component/StyledGlobal";
import StyledProps from "./component/StyledProps";

function App() {
  return (
    <>
      <StyledComp />
      <MyButton>버튼</MyButton>
      <MyStyledButton>버튼</MyStyledButton>
      <StyledCommon />
      <GlobalStyle />
      <StyledProps />
    </>
  );
}

export default App;
