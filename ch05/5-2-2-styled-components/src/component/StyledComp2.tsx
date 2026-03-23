import type { ReactNode } from "react";
import styled from "styled-components";

export type MyButtonProps = {
  className?: string;
  children: ReactNode;
};

export function MyButton({ className: classname, children }: MyButtonProps) {
  return <button className={classname}>{children}</button>;
}

export const MyStyledButton = styled(MyButton)`
  display: block;
  background-color: royalblue;
  color: white;
  font-weight: bold;
  width: 80px;
  height: 50px;
`;
