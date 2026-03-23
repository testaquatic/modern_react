import styled from "styled-components";

const MyPanel = styled.div`
  width: 300px;
  padding: 10px;
  border: 1px solid black;
  border-radius: 5px;
  background-color: royalblue;
  color: white;
`;

export default function StyledComp() {
  return (
    <div>
      <MyPanel>
        <b>Styled JSX</b>는 표준 JSX 표현식에 스타일 정의를 ...
      </MyPanel>
    </div>
  );
}
