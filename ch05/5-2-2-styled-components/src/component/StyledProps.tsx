import type { DetailedHTMLProps, HtmlHTMLAttributes } from "react";
import styled from "styled-components";
import type { IStyledComponentBase } from "styled-components/dist/types";

type MyPanelProps = DetailedHTMLProps<
  HtmlHTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  theme?: {
    color?: string;
    radius?: boolean;
  };
};

const MyPanel: IStyledComponentBase<"web", MyPanelProps> = styled.div`
  width: 300px;
  padding: 10px;
  border: 1px solid black;
  color: white;
  border-radius: ${(props) => (props.theme.radius ? "10px" : "0px")};
  background-color: ${(props) => props.theme.color};
`;

export default function StyledProps(props: MyPanelProps) {
  return (
    <MyPanel
      {...props}
      theme={{
        radius: true,
        color: "royalblue",
      }}
    >
      <b>Styled JSX</b>는 JSX 표현식에 스타일 정의를...
    </MyPanel>
  );
}
