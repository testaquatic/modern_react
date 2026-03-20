import { useCallback, useState, type ChangeEvent } from "react";

export default function FormCheckMulti() {
  const [form, setForm] = useState({
    animal: ["dog", "hamster"],
  });

  const handleFormMulti = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const fa = form.animal;
      if (e.target.checked) {
        fa.push(e.target.value);
      } else {
        fa.splice(fa.indexOf(e.target.value), 1);
      }

      setForm((form) => ({
        ...form,
        [e.target.name]: fa,
      }));
    },
    [setForm],
  );

  const show = useCallback(() => {
    console.log(`좋아하는 동물: ${form.animal}`);
  }, [form]);

  return (
    <form>
      <fieldset>
        <legend>좋아하는 동물:</legend>
        <label htmlFor="animal_dog">개</label>
        <input
          type="checkbox"
          name="animal"
          id="animal_dog"
          value="dog"
          checked={form.animal.includes("dog")}
          onChange={handleFormMulti}
        />
        <br />
        <label htmlFor="animal_cat">고양이</label>
        <input
          type="checkbox"
          name="animal"
          id="animal_cat"
          value="cat"
          checked={form.animal.includes("cat")}
          onChange={handleFormMulti}
        />
        <br />
        <label htmlFor="animal_hamster">햄스터</label>
        <input
          type="checkbox"
          name="animal"
          id="animal_hamster"
          value="hamster"
          checked={form.animal.includes("hamster")}
          onChange={handleFormMulti}
        />
        <br />
        <label htmlFor="animal_rabbit">토끼</label>
        <input
          type="checkbox"
          name="animal"
          id="animal_rabbit"
          value="rabbit"
          checked={form.animal.includes("rabbit")}
          onChange={handleFormMulti}
        />
      </fieldset>
      <button type="button" onClick={show}>
        보내기
      </button>
    </form>
  );
}
