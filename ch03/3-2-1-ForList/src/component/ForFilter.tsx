import React from "react";
import type { Books } from "../data/books";

export type ForFilterProps = { src: Books };

export default function ForFilter({ src }: ForFilterProps) {
  const lowPrice = src.filter((book) => book.price < 25000);

  return (
    <>
      <h2>ForFilter</h2>
      <dl>
        {lowPrice.map((elem) => {
          return (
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
          );
        })}
      </dl>
    </>
  );
}
