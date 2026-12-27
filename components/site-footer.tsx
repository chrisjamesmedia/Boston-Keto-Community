export function SiteFooter() {
  return (
    <footer>
      <strong>Boston Keto Community</strong>
      <span>Organized by Chris James · Greater Boston</span>
      <span className="footer-links">
        <a href="/meals">Meals</a>
        <a href="/events">Events</a>
        <a href="/directory">Resource Directory</a>
        <a href="/coaching">Coaching</a>
        <a href="/#email-list">Email list</a>
        <a href="/#contact">Contact</a>
      </span>
      <span className="footer-credit">
        Photo:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Boston_Common_in_the_fall_04.jpg" target="_blank" rel="noreferrer">
          Dariusz Jemielniak / Wikimedia Commons (CC BY-SA 4.0)
        </a>
      </span>
    </footer>
  );
}
