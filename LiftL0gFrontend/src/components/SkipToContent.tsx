/**
 * Accessibility: skip-to-main-content link.
 * Visually hidden until focused via keyboard — lets keyboard/screen reader
 * users jump past the navbar directly to page content.
 */
export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]
                 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold
                 focus:text-white focus:bg-brand-primary focus:shadow-lg focus:outline-none"
    >
      Skip to main content
    </a>
  );
}
