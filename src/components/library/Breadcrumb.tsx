import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[var(--text-muted)]">
      <ol className="flex flex-wrap items-center gap-y-1 gap-x-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 shrink-0 opacity-60 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              )}
              {isLast || (!item.href && !item.onClick) ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={
                    isLast
                      ? 'font-medium text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }
                >
                  {item.label}
                </span>
              ) : item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors focus-visible:rounded-sm"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  href={item.href}
                  className="hover:text-[#092D24] dark:hover:text-[#C6A45B] transition-colors focus-visible:rounded-sm"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
