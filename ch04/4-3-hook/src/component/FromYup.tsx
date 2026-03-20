import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type FieldErrors } from "react-hook-form";
import yup from "./yup.kr.ts";

export type FormValuesType = {
  name: string;
  gender: string;
  email?: string;
  memo?: string;
};

declare module "yup" {
  interface StringSchema {
    ng(): StringSchema;
  }
}

export default function FormYup() {
  yup.addMethod(yup.string, "ng", function () {
    return this.test(
      "ng",
      ({ label }) => `${label}에 적절하지 않은 단어가 포함되어 있습니다.`,
      (value) => {
        const ngs = ["폭력", "죽음", "그로테스크"];
        for (const ng of ngs) {
          if (value?.includes(ng)) {
            return false;
          }
        }
        return true;
      },
    );
  });

  const schema = yup.object({
    name: yup.string().label("이름").trim().lowercase().required().max(20),
    gender: yup.string().label("성별").required(),
    email: yup.string().label("이메일 주소").email(),
    memo: yup.string().label("비고").required().min(10).ng(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "홍길동",
      email: "admin@example.com",
      gender: "male",
      memo: "",
    },
    resolver: yupResolver(schema),
  });

  const onsubmit = (data: FormValuesType) => {
    console.log(data);
  };

  const onerror = (err: FieldErrors<FormValuesType>) => console.log(err);

  return (
    <>
      <h2>FormYup</h2>
      <form onSubmit={handleSubmit(onsubmit, onerror)}>
        <div>
          <label htmlFor="name">이름:</label>
          <br />
          <input type="text" id="name" {...register("name")} />
          <div>{errors.name?.message}</div>
        </div>
        <div>
          <label>성별</label>
          <br />
          <label>
            <input type="radio" value="male" {...register("gender")} />
            남성
          </label>
          <label>
            <input type="radio" value="female" {...register("gender")} />
            여성
          </label>
          <div>{errors.gender?.message}</div>
        </div>
        <div>
          <label htmlFor="email">이메일 주소:</label>
          <br />
          <input type="email" id="email" {...register("email")} />
          <div>{errors.email?.message}</div>
        </div>
        <div>
          <label htmlFor="memo">비고:</label>
          <textarea id="memo" {...register("memo")}></textarea>
          <div>{errors.memo?.message}</div>
        </div>
        <div>
          <button type="submit">제출하기</button>
        </div>
      </form>
    </>
  );
}
