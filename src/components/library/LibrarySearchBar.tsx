import { Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LibrarySearchBarProps {
  query: string;
  onChange: (value: string) => void;
  onClear: () => void;
  suggestions: string[];
  onSelectSuggestion: (term: string) => void;
}

export function LibrarySearchBar({
  query,
  onChange,
  onClear,
  suggestions,
  onSelectSuggestion,
}: LibrarySearchBarProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-3">
      <label htmlFor="library-search-input" className="sr-only">
        {t.libraryPage.searchLabel}
      </label>

      <div className="flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 focus-within:border-[#C6A45B] transition-colors">
        <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" strokeWidth={1.6} aria-hidden="true" />
        <input
          id="library-search-input"
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.libraryPage.searchPlaceholder}
          className="w-full bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[#092D24] dark:hover:text-[#F5F0E5] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8 transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.libraryPage.clearSearch}</span>
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[var(--text-muted)]">
        <p>{t.libraryPage.searchScopeNote}</p>
        {!query && suggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 shrink-0">
            <span className="font-medium">{t.libraryPage.suggestionsLabel}:</span>
            {suggestions.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onSelectSuggestion(term)}
                className="text-[var(--accent-primary)] hover:underline whitespace-nowrap"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
