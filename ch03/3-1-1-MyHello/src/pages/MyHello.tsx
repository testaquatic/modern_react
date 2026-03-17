type MyHelloProps = {
  myName: string;
};

function MyHello({ myName }: MyHelloProps) {
  return <div>안녕하세요. {myName}님!</div>;
}

export default MyHello;
