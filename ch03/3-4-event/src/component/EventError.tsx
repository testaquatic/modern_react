import {
  type DetailedHTMLProps,
  type ImgHTMLAttributes,
  useCallback,
  useState,
} from "react";

import noImage from "../asset/noimage.jpg";

type imgProps = DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
>;

export type EventErrorProps = {} & imgProps;

export default function EventError({ src, alt, ...props }: EventErrorProps) {
  const [path, setPath] = useState(src);

  const handleError = useCallback(() => setPath(noImage), [setPath]);

  return <img {...props} src={path} alt={alt} onError={handleError} />;
}
