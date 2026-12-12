# @uniprint/classnames

Lightweight, zero-dependency TypeScript utility for conditionally joining CSS and SCSS class names.

## Installation

```bash
npm install @uniprint/classnames
```

## Usage

```ts
import { cn } from "@uniprint/classnames";

// Strings
cn("button", "primary", "large");
// => "button primary large"

// Conditional expressions & falsy values
const isActive = true;
const isDisabled = false;

cn("button", isActive && "active", isDisabled && "disabled", null, undefined);
// => "button active"

// Objects (truthy values include the key, falsy values are ignored)
cn("button", {
  active: true,
  disabled: false,
  primary: 1,
  hidden: "",
});
// => "button active primary"

// Mixed arguments & automatic trimming
cn("  button ", { " active ": true, ignored: false }, isActive && "primary");
// => "button active primary"
```

## React Example

```tsx
import { cn } from "@uniprint/classnames";
import styles from "./Button.module.scss";

type ButtonProps = {
  isActive?: boolean;
  className?: string;
};

export function Button({ isActive, className }: ButtonProps) {
  return (
    <button className={cn(styles.button, { [styles.active]: isActive }, className)}>
      Click me
    </button>
  );
}
```

## Features

- Zero runtime dependencies
- Written in TypeScript with built-in `.d.ts` type definitions
- Supports strings, conditional expressions, and key-value objects
- Automatically trims extra spaces and ignores empty/falsy values
- Works with CSS, SCSS modules, Tailwind CSS, React, and vanilla JS/TS

## License

[MIT](./LICENSE)
