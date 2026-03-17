import React from "react";
import type { Books } from "../data/books";

export type ForListProps = {
  src: Books;
};

export default function ForList({ src }: ForListProps) {
  return (
    <>
      <h2>ForList</h2>
      <dl>
        {src.map((elem) => (
          <React.Fragment key={elem.isbn}>
            <dt>
              <a
                href={`https://wikibook.co.kr/images/cover/s/${elem.isbn}.jpg`}
              >
                {elem.title} ({elem.price}원)
              </a>
            </dt>
            <dd>{elem.summary}</dd>
          </React.Fragment>
        ))}
      </dl>
    </>
  );
}
