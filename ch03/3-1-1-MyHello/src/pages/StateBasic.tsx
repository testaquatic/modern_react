import { useState } from "react";

type StateBasicProps = {
  init: number;
};

export default function StateBasic({ init = 0 }: StateBasicProps) {
  const [count, setCount] = useState(init);
  console.log(`count is ${count}`);
  const handleClick = () => setCount(count + 1);

  return (
    <>
      <button onClick={handleClick}>카운트</button>
      <p>{count}번 클릭했습니다.</p>
    </>
  );
}
