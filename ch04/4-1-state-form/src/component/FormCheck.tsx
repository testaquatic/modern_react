import { useCallback, useState, type ChangeEvent } from "react";

export default function FormCheck() {
  const [form, setForm] = useState({
    agreement: true,
  });

  const handleFormCheck = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((form) => ({
        ...form,
        [e.target.name]: e.target.checked,
      }));
    },
    [setForm],
  );

  const show = useCallback(() => {
    console.log(`동의 확인: ${form.agreement ? "동의" : "동의하지 않음"}`);
  }, [form]);

  return (
    <form>
      <label htmlFor="agreement">동의합니다:</label>
      <input
        type="checkbox"
        name="agreement"
        id="agreement"
        checked={form.agreement}
        onChange={handleFormCheck}
      />
      <br />
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
