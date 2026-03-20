import { useCallback, useState, type SyntheticEvent } from "react";

export default function StateForm() {
  const [form, setForm] = useState({ name: "홍길동", age: 18 });
  const handleForm = useCallback(
    (e: SyntheticEvent<HTMLInputElement>) => {
      if (e.target instanceof HTMLInputElement && (e.target.name === "name" || e.target.name === "age")) {
        setForm({
          ...form,
          [e.target.name]: e.target.value,
        });
      } else {
        console.log("invalid input");
        return;
      }
    },
    [setForm, form],
  );

  const show = useCallback(() => {
    console.log(`안녕하세요. ${form.name} (${form.age}세) 님!`);
  }, [form]);

  return (
    <form>
      <div>
        <label htmlFor="name">이름: </label>
        <input
          type="text"
          name="name"
          id="name"
          onChange={handleForm}
          value={form.name}
        />
      </div>
      <div>
        <label htmlFor="age">나이: </label>
        <input
          type="number"
          name="age"
          id="age"
          onChange={handleForm}
          value={form.age}
        />
      </div>
      <div>
        <button type="button" onClick={show}>
          보내기
        </button>
      </div>
      <p>
        안녕하세요, {form.name} ({form.age}세) 님!
      </p>
    </form>
  );
}
