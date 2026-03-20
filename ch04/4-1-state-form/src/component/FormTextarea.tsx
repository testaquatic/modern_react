import { useCallback, useState, type ChangeEvent } from "react";

export default function FormTextArea() {
  const [form, setForm] = useState({
    comment: "다양한 폼 요소를...",
  });

  const handleForm = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    },
    [setForm],
  );

  const show = useCallback(() => {
    console.log(`댓글: ${form.comment}`);
  }, [form]);

  return (
    <form>
      <label htmlFor="comment">댓글</label>
      <br />
      <textarea
        name="comment"
        id="comment"
        cols={30}
        rows={7}
        onChange={handleForm}
        value={form.comment}
      />
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
