import type { Meta, StoryObj } from "@storybook/react-vite";
import MyButton from "./MyButton";
import { expect, fn, userEvent, within } from "storybook/test";

/** 속성 설정에 따라 다양한 버튼 생성 */
export default {
  title: "component/MyButton",
  component: MyButton,
  tags: ["autodocs"],

  args: {
    handleClick: fn(),
  },

  // 타입스크립트에서 타입 정보를 활용할 수 있다.
  argTypes: {
    primary: {
      description: "Primary 색상 활성화 여부",
    },
    backgroundColor: {
      description: "배경색",
    },
    size: {
      control: {
        type: "select",
      },
      description: "버튼 크기",
    },
    label: {
      description: "버튼 텍스트",
    },
    handleClick: {
      description: "click handler",
    },
  },

  decorators: [
    (Story) => (
      <div
        style={{
          height: 150,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ccc",
        }}
      >
        <Story />
      </div>
    ),
  ],

  parameters: {
    backgrounds: {
      options: [
        { name: "ghostwite", value: "#f8f8ff" },
        { name: "aquamarine", value: "#7fffd4" },
        { name: "coral", value: "#ff7f50" },
      ],
    },
  },

  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await userEvent.click(button);
    await userEvent.click(button);
    await expect(args.handleClick).toHaveBeenCalledTimes(2);
  },
} satisfies Meta<typeof MyButton>;

type Story = StoryObj<typeof MyButton>;

export const Primary: Story = {
  args: {
    primary: true,
    size: "medium",
    label: "버튼",
    handleClick: () => console.log("click"),
  },
};

export const White: Story = {
  args: {
    size: "small",
    label: "버튼",
    backgroundColor: "#fff",
  },
};

export const Yellow: Story = {
  args: {
    ...White.args,
    backgroundColor: "yellow",
  },
};
