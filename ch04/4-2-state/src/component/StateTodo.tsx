import {
  useCallback,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from "react";

import "./StateTodo.css";
export default function StateTodo() {
  const [title, setTitle] = useState("");
  const [todo, setTodo] = useState<
    { id: number; title: string; created: Date; isDone: boolean }[]
  >([]);
  const [maxId, setMaxId] = useState(0);
  const [desc, setDesc] = useState(true);

  const handleChangeTitle = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value),
    [setTitle],
  );

  const handleClick = useCallback(() => {
    setTodo((todo) => [
      ...todo,
      {
        id: (() => {
          setMaxId((maxId) => maxId + 1);
          return maxId;
        })(),
        title,
        created: new Date(),
        isDone: false,
      },
    ]);
  }, [setTodo, setMaxId, maxId, title]);

  const handleDone = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      setTodo((todo) =>
        todo.map((item) => {
          if (
            e.target instanceof HTMLButtonElement &&
            item.id === Number(e.target.dataset.id)
          ) {
            return {
              ...item,
              isDone: true,
            };
          } else {
            return item;
          }
        }),
      );
    },
    [setTodo],
  );

  const handleRemove = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      setTodo((todo) => {
        const target = e.target;
        if (target instanceof HTMLButtonElement) {
          return todo.filter((item) => item.id !== Number(target.dataset.id));
        }
        return todo;
      });
    },
    [setTodo],
  );

  const handleSort = useCallback(() => {
    setTodo((todo) => {
      const sorted = [...todo];
      sorted.sort((m, n) => {
        if (desc) {
          return n.created.getTime() - m.created.getTime();
        } else {
          return m.created.getTime() - n.created.getTime();
        }
      });

      return sorted;
    });

    setDesc((desc) => !desc);
  }, [setTodo, setDesc, desc]);

  return (
    <div>
      <label>
        해야 할 일
        <input
          type="text"
          name="title"
          value={title}
          onChange={handleChangeTitle}
        />
      </label>
      <button type="button" onClick={handleClick}>
        추가하기
      </button>
      <button type="button" onClick={handleSort}>
        정렬({desc ? "↑" : "↓"})
      </button>
      <hr />
      <ul>
        {todo.map((item) => (
          <li key={item.id} className={item.isDone ? "done" : ""}>
            {item.title}
            <button type="button" onClick={handleDone} data-id={item.id}>
              완료
            </button>
            <button type="button" onClick={handleRemove} data-id={item.id}>
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
