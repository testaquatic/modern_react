import { useCallback, useState, type ChangeEvent } from "react";

export default function FormSelect() {
  const [form, setForm] = useState({
    animal: "dog",
  });

  const handleForm = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      setForm({
        ...form,
        [e.target.name]: e.target.value,
      });
    },
    [setForm],
  );

  const show = useCallback(() => {
    console.log(`좋아하는 동물: ${form.animal}`);
  }, [form]);

  return (
    <form>
      <label htmlFor="animal">좋아하는 동물:</label>
      <select
        name="animal"
        id="animal"
        value={form.animal}
        onChange={handleForm}
      >
        <option value="dog">개</option>
        <option value="cat">고양이</option>
        <option value="hamster">햄스터</option>
        <option value="rabbit">토끼</option>
      </select>
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
