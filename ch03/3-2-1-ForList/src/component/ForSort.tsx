import type { Books } from "../data/books";
import ForItem from "./ForItem";

export type ForSortProps = { src: Books };

const ForSort = ({ src }: ForSortProps) => {
  src.sort((a, b) => a.price - b.price);

  return (
    <>
      <h2>ForSort</h2>
      <dl>
        {src.map((elem) => {
          return <ForItem book={elem} key={elem.isbn}></ForItem>;
        })}
      </dl>
    </>
  );
};

export default ForSort;
