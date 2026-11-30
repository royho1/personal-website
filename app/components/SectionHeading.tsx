import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  children: ReactNode;
  /** Default `h2`. Use `h1` on standalone pages that reuse a homepage section. */
  as?: "h1" | "h2" | "h3";
  /** Optional mark before the title (e.g. Atlas dog). */
  leading?: ReactNode;
  /** Optional control after the title (e.g. GitHub link). */
  trailing?: ReactNode;
  className?: string;
};

const TITLE =
  "text-center text-2xl font-semibold tracking-tight text-sky-950 md:text-3xl dark:text-sky-100";

/**
 * Shared homepage section title: centered, no hover weight change.
 */
export default function SectionHeading({
  id,
  children,
  as: Tag = "h2",
  leading,
  trailing,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mx-auto flex w-max max-w-full items-center justify-center gap-2.5 ${className}`.trim()}
    >
      {leading}
      <Tag id={id} className={TITLE}>
        {children}
      </Tag>
      {trailing}
    </div>
  );
}
