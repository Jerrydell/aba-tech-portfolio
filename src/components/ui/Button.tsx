import type { AnchorHTMLAttributes } from "react";

const styles = {
  primary: "bg-accent text-on-accent hover:shadow-glow",
  secondary: "border border-line text-ink hover:border-accent",
};

export function Button({ variant = "primary", className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof styles }) {
  return <a className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition ${styles[variant]} ${className}`} {...props} />;
}
