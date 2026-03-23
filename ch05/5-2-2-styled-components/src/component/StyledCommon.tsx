import styled from "styled-components";
import PanelBase from "./StyledCommon.css";

const MyPanel = styled.div`
  ${PanelBase}
  width: 300px;
  background: green;
`;

export default function StyledCommon() {
  return <MyPanel>MyPanel</MyPanel>;
}
