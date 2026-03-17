import type { Book, Books } from "../data/books";
import React, { type ReactNode } from "react";

export type ListTemplateProps = {
  src: Books;
  children: ((elem: Book) => ReactNode) | ReactNode;
};

export default function ListTemplate({
  src,
  children: _children,
}: ListTemplateProps) {
  const children =
    typeof _children === "function" ? _children : () => _children;

  return (
    <dl>
      {src.map((elem) => (
        <React.Fragment key={elem.isbn}>{children(elem)}</React.Fragment>
      ))}
    </dl>
  );
}
