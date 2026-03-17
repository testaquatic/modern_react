import { useCallback, useState } from "react";

export type EventMouseProps = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
};

export default function EventMouse({
  beforeSrc,
  afterSrc,
  alt,
}: EventMouseProps) {
  const [current, setCurrent] = useState(beforeSrc);

  const handleEnter = useCallback(() => setCurrent(afterSrc), [afterSrc]);
  const handleLeave = useCallback(() => setCurrent(beforeSrc), [beforeSrc]);

  return (
    <img
      src={current}
      alt={alt}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    />
  );
}
