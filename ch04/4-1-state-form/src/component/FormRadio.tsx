import { useCallback, useState, type ChangeEvent } from "react";

export default function FormRadio() {
  const [form, setForm] = useState({ os: "windows" });

  const handleForm = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setForm((form) => ({
        ...form,
        [e.target.name]: e.target.value,
      }));
    },
    [setForm],
  );

  const show = useCallback(() => {
    console.log(`사용 OS: ${form.os}`);
  }, [form]);

  return (
    <form>
      <fieldset>
        <legend>사용 OS</legend>
        <label htmlFor="os_win">Windows</label>
        <input
          type="radio"
          name="os"
          id="os_win"
          value="windows"
          checked={form.os === "windows"}
          onChange={handleForm}
        />
        <br />
        <label htmlFor="os_mac">macOS</label>
        <input
          type="radio"
          name="os"
          id="os_mac"
          value="macOS"
          checked={form.os === "macOS"}
          onChange={handleForm}
        />
        <br />
        <label htmlFor="os_lin">Linux</label>
        <input
          type="radio"
          name="os"
          id="os_lin"
          value="linux"
          checked={form.os === "linux"}
          onChange={handleForm}
        />
      </fieldset>
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
