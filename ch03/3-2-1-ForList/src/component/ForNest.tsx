import type books from "../data/books";
import ForItem from "./ForItem";

export type ForNestProps = {
  src: typeof books;
};

export default function ForNest({ src }: ForNestProps) {
  return (
    <>
      <h2>ForNest</h2>
      <dl>
        {src.map((elem) => (
          <ForItem book={elem} key={elem.isbn}></ForItem>
        ))}
      </dl>
    </>
  );
}
