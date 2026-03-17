import "./App.css";
import ListTemplate from "./componet/ListTemplate";
import SelectedStyle from "./componet/SelectedStyle";
import StateBasic from "./componet/StateBasic";
import StateParent from "./componet/StateParent";
import StyledPanel from "./componet/StyledPanel";
import TitledPanel from "./componet/TitledPanel";
import books from "./data/books";

function App() {
  return (
    <>
      <SelectedStyle mode="light" />
      <StyledPanel>
        <p>회원 모집 중!</p>
        <p>위키북스 프로젝트에 오신 것을 환영합니다!</p>
      </StyledPanel>
      <TitledPanel>
        <p key="title">회원 모집 중!</p>
        <p key="body">위키북스 프로젝트에 오신 것을 환영합니다!</p>
      </TitledPanel>
      <ListTemplate src={books}>
        {(elem) => (
          <>
            <dt>
              <a
                href={`https://wikibook.co.kr/images/cover/s/${elem.isbn}.jpg`}
              >
                {elem.title} ({elem.price}원)
              </a>
            </dt>
            <dd>{elem.summary}</dd>
          </>
        )}
      </ListTemplate>
      <StateBasic init={0} />
      <StateParent />
    </>
  );
}

export default App;
