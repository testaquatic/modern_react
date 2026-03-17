import { useState } from "react";

export type StateBasicProps = {
  init: number;
};

export default function StateBasic({ init }: StateBasicProps) {
  const [count, setCount] = useState(init);

  const handleClick = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };

  return (
    <>
      <button onClick={handleClick}>카운트</button>
      <p>{count}번 클릭했습니다.</p>
    </>
  );
}
