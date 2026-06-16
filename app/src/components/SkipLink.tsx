export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="fixed top-0 left-0 z-[9999] px-4 py-2 bg-blue-600 text-white font-semibold rounded-none translate-y-[-100%] focus:translate-y-0 transition-transform"
      aria-label="Skip to main content"
    >
      Skip to main content
    </a>
  );
}
