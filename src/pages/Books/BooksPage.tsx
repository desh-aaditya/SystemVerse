import { useMemo, useState } from 'react';
import { BookMarked, RotateCcw, Search, X } from 'lucide-react';
import { BookCard } from '../../components/cards/BookCard';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PageContainer } from '../../components/layout/PageContainer';
import { bookCategories, recommendedBooks } from '../../data/books/books';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { BookCategory } from '../../types';
import { cn } from '../../utils/cn';

export function BooksPage() {
  useDocumentTitle('Books');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BookCategory>('All');

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return recommendedBooks.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query) ||
        book.difficulty.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedCategory]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-bp-border bg-bp-surface bp-grid-bg">
        <PageContainer className="py-14 sm:py-16 space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              eyebrow="Engineering Reading List"
              title="Recommended System Design Books"
              description="Foundational books authored by engineers and researchers covering distributed systems, storage internals, architecture trade-offs, and production reliability."
            />

            <div className="flex items-center gap-3 rounded-xl border border-bp-border bg-bp-surface px-4 py-3 shadow-bp-sm shrink-0">
              <BookMarked className="h-5 w-5 text-bp-primary" aria-hidden="true" />
              <div>
                <p className="font-mono text-lg font-bold leading-none text-bp-text">
                  {recommendedBooks.length}
                </p>
                <p className="mt-1 font-mono text-[11px] text-bp-muted">
                  Curated Titles
                </p>
              </div>
            </div>
          </div>

          {/* Search & Category Controls */}
          <div className="space-y-4 border-t border-bp-border pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bp-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, topic, or difficulty…"
                  aria-label="Search recommended books"
                  className="h-10 w-full rounded-lg border border-bp-border bg-bp-surface pl-10 pr-9 text-sm text-bp-text placeholder:text-bp-muted/80 transition-colors hover:border-bp-border-strong focus:border-bp-primary focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-bp-muted transition-colors hover:bg-bp-surface-secondary hover:text-bp-text cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Reset filters
                </Button>
              )}
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter books by category"
            >
              {bookCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      isActive
                        ? 'border-bp-primary bg-bp-primary text-bp-on-primary'
                        : 'border-bp-border bg-bp-surface text-bp-muted hover:border-bp-border-strong hover:text-bp-text'
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Books Grid */}
      <section className="py-12 sm:py-16">
        <PageContainer>
          <p className="mb-6 font-mono text-xs text-bp-muted" aria-live="polite">
            Showing <span className="font-semibold text-bp-text">{filteredBooks.length}</span> of{' '}
            {recommendedBooks.length} books
            {selectedCategory !== 'All' && (
              <>
                {' '}
                in <span className="text-bp-primary">{selectedCategory}</span>
              </>
            )}
          </p>

          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching books found"
              description="Try adjusting your search keywords or selecting a different category filter."
              action={
                <Button variant="primary" size="sm" onClick={resetFilters}>
                  Show all {recommendedBooks.length} books
                </Button>
              }
            />
          )}
        </PageContainer>
      </section>
    </div>
  );
}
