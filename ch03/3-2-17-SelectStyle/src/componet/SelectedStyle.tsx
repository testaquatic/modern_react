import "./SelectedStyle.css";

type SelectedStyleProps = {
  mode: "light" | "dark";
};

const SelectedStyle = ({ mode }: SelectedStyleProps) => {
  return (
    <>
      <h2>SelectedStyle</h2>
      <div className={`box ${mode === "light" ? "light" : "dark"}`}>
        Hello World!
      </div>
    </>
  );
};

export default SelectedStyle;
