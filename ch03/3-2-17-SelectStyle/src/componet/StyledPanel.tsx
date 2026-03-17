import type { ReactNode } from "react";

export type StyledPanelProps = {
  children: ReactNode;
};

const StyledPanel = ({ children }: StyledPanelProps) => {
  return (
    <>
      <h2>StyledPanel</h2>
      <div
        style={{
          margin: 50,
          padding: 20,
          border: "1px solid black",
          borderRadius: 10,
          width: "fit-content",
          boxShadow: "10px 5px 5px #999",
          backgroundColor: "white",
        }}
      >
        {children}
      </div>
    </>
  );
};

export default StyledPanel;
