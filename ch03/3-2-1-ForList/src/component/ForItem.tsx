import type { Book } from "../data/books";
import Download from "./Download";

type ForItemProps = {
  book: Book;
};

const ForItem = ({ book }: ForItemProps) => {
  return (
    <>
      <dt>
        <a href={`https://wikibook.co.kr/images/cover/s/${book.isbn}.jpg`}>
          {book.title} ({book.price}원)
        </a>
      </dt>
      <dd>
        {book.summary}
        {book.download && <Download slug={book.slug} />}
      </dd>
    </>
  );
};

export default ForItem;
