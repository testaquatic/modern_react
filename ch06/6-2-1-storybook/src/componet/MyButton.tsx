import type {
  ButtonHTMLAttributes,
  DetailedHTMLProps,
  MouseEventHandler,
} from "react";

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export type MyButtonProps = {
  primary: boolean;

  backgroundColor?: string;

  size: "small" | "medium" | "large";

  label: string;

  handleClick?: MouseEventHandler<HTMLButtonElement>;
} & ButtonProps;

export default function MyButton({
  primary = false,
  backgroundColor = undefined,
  size = "medium",
  label = "Button",
  handleClick,
  ...props
}: MyButtonProps) {
  const mode = primary
    ? "storybook-button--primary"
    : "storybook-button--secondary";

  return (
    <button
      {...props}
      type="button"
      className={["storybook-button", `storybook-button--${size}`, mode].join(
        " ",
      )}
      style={{ backgroundColor }}
      onClick={handleClick}
    >
      {label}
    </button>
  );
}
