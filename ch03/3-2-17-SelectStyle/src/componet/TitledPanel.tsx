import type { ReactNode } from "react";

export type TitledPanelProps = {
  children: ReactNode;
};

const TitledPanel = ({ children }: TitledPanelProps) => {
  let title = children;
  let body = null;

  if (children instanceof Array) {
    title = children.find((elem) => elem.key === "title");
    body = children.find((elem) => elem.key === "body");
  }

  return (
    <>
      <h2>TitledPanel</h2>
      <div
        style={{
          margin: 50,
          padding: 5,
          border: "1px solid black",
          borderRadius: 10,
          width: "fit-content",
          boxShadow: "10px 5px 5px #999",
          backgroundColor: "white",
        }}
      >
        {title}
        <hr />
        {body}
      </div>
    </>
  );
};

export default TitledPanel;
