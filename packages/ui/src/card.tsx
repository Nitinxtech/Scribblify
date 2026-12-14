import { type JSX } from "react";

export function Card({
  className,
  title,
  children,
  href,
}: {
  className?: string;
  title?: string;
  children: React.ReactNode;
  href?: string;
}): JSX.Element {
  return (
    <a
      className={className}
      href={
        href
          ? `${href}?utm_source=create-turbo&utm_medium=basic&utm_campaign=create-turbo`
          : undefined
      }
      rel="noopener noreferrer"
      target="_blank"
    >
      {title && (
        <h2>
          {title} <span>-&gt;</span>
        </h2>
      )}
      <p>{children}</p>
    </a>
  );
}
