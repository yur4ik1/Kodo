import Link from "next/link";
import Icon from "./Icon";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({
  items,
  home,
  label,
  className = "justify-center",
}: {
  items: BreadcrumbItem[];
  /** first crumb: the homepage in the page's language */
  home: BreadcrumbItem;
  label: string;
  /** alignment of the row */
  className?: string;
}) {
  return (
    <nav aria-label={label}>
      <ol className={`flex flex-wrap items-center gap-1.5 text-[13px] text-subtle ${className}`}>
        <li>
          <Link href={home.href ?? "/"} className="transition-colors duration-[180ms] ease-[ease] hover:text-fg">
            {home.label}
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex min-w-0 items-center gap-1.5">
            <Icon name="chevron-right" className="size-3.5 flex-none opacity-60" />
            {item.href ? (
              <Link href={item.href} className="transition-colors duration-[180ms] ease-[ease] hover:text-fg">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="max-w-[46ch] truncate text-soft">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
