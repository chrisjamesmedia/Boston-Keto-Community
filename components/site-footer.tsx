export function SiteFooter() {
  return (
    <footer>
      <strong>Boston Keto Community</strong>
      <span>Organized by Chris James · Greater Boston</span>
      <span className="footer-links">
        <a href="/meals">Meals</a>
        <a href="/events">Events</a>
        <a href="/directory">Resource Directory</a>
        <a href="/#contact">Contact</a>
      </span>
      <span className="footer-credit">
        Photo:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Boston_skyline_at_dusk_November_2024.jpg" target="_blank" rel="noreferrer">
          4300streetcar / Wikimedia Commons (CC BY 4.0)
        </a>
      </span>
    </footer>
  );
}
