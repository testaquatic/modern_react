import { useCallback, useRef } from "react";

export default function FormFile() {
  const file = useRef<HTMLInputElement>(null);

  const show = useCallback(() => {
    const fs = file.current?.files;

    if (!fs) {
      return;
    }

    for (const f of fs) {
      console.log(`파일명:${f.name}`);
      console.log(`종류:${f.type}`);
      console.log(`크기:${f.size}`);
    }
  }, [file]);

  return (
    <form>
      <input type="file" ref={file} multiple />
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
