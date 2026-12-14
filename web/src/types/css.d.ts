import "react";

// Allow CSS custom properties (style={{ "--i": "3" }}) in inline styles.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
