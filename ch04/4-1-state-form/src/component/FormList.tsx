import { useCallback, useState, type ChangeEvent } from "react";

export default function FormList() {
  const [form, setForm] = useState({ animal: ["dog", "hamster"] });

  const handleFormList = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      const data: string[] = [];
      const opts = e.target.options;

      for (const opt of opts) {
        if (opt.selected) {
          data.push(opt.value);
        }
      }

      setForm((_) => ({
        ...form,
        [e.target.name]: data,
      }));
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
        id="animal"
        name="animal"
        value={form.animal}
        size={4}
        multiple
        onChange={handleFormList}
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
