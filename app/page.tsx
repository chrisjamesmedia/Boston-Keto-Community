import { ApplyForm } from "@/components/apply-form";
import { ContactForm } from "@/components/contact-form";
import { directoryListings } from "@/lib/directory";
import { upcomingPreviewEvents } from "@/lib/events";

export default function Home() {
  const events = upcomingPreviewEvents(3);
  const listings = directoryListings.slice(0, 3);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>A local hub for keto and metabolic therapies</h1>
            <p className="intro">
              Boston Keto Community is the front door for people practicing ketogenic diets and metabolic therapies in Greater Boston and online. Find meals, events, a resource directory, and coaching.
            </p>
            <div className="hero-actions">
              <a className="button" href="/events">
                See upcoming events
              </a>
              <a className="secondary" href="#apply">
                Apply to join
              </a>
            </div>
          </div>
          <aside className="weekly">
            <dl>
              <div>
                <dt>Community</dt>
                <dd>Meals, events &amp; resource directory</dd>
              </div>
              <div>
                <dt>Meal collective</dt>
                <dd>Somerville pickup</dd>
              </div>
              <div>
                <dt>Target price</dt>
                <dd>Under $20 / meal</dd>
              </div>
              <div>
                <dt>Membership</dt>
                <dd>Sliding-scale founding</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="boston-banner">
        <img
          src="/images/boston-public-garden.jpg"
          alt="Boston Public Garden lagoon with willows and the Back Bay skyline"
          width={1600}
          height={1000}
        />
        <p className="photo-credit">
          Boston Public Garden and the Back Bay skyline. Photo:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Boston_Public_Garden_lagoon_and_Back_Bay_skyline,_Boston,_Massachusetts.jpg" target="_blank" rel="noreferrer">
            Christian David / Wikimedia Commons (CC BY-SA 4.0)
          </a>
        </p>
      </section>

      <section className="section pillars">
        <h2>Three ways in</h2>
        <div className="pillar-grid">
          <article>
            <h3>Meals</h3>
            <p>The shared-chef Somerville collective, plus other public keto meal providers serving Massachusetts.</p>
            <a className="secondary" href="/meals">
              See meal options
            </a>
          </article>
          <article>
            <h3>Events</h3>
            <p>A curated calendar of Boston and online keto and metabolic therapy gatherings, with links to each host’s public page.</p>
            <a className="secondary" href="/events">
              Browse the calendar
            </a>
          </article>
          <article>
            <h3>Resource Directory</h3>
            <p>Public clinicians, dietitians, coaches, meal providers, and community resources. Listings are informational and are not endorsements or medical advice.</p>
            <a className="secondary" href="/directory">
              Open the resource directory
            </a>
          </article>
        </div>
      </section>

      <section className="section how" id="meals">
        <h2>Shared-chef meal collective</h2>
        <div>
          <p>
            We pool our orders, buy ingredients in bulk and share the cost of chef time. Choose your portions from a rotating weekly menu, then pick up your prepared meals in Somerville. Individual requests can be discussed up front.
          </p>
          <p>
            This remains a core pillar of Boston Keto Community: professionally prepared ketogenic meals with healthy ingredients, a shared chef, and a local group for people practicing keto and metabolic therapies.
          </p>
          <p>
            <a className="secondary" href="/meals">
              More about meals
            </a>
          </p>
        </div>
      </section>

      <section className="section menu">
        <div>
          <h2>Sample menu</h2>
          <p>Whole ingredients, thoughtful recipes and a rotating selection of meals.</p>
          <p className="small-note">These are recipe examples, not an orderable menu. We will confirm portions, ingredients and costs before cooking.</p>
        </div>
        <div className="menu-list">
          <article>
            <h3>Pan-seared chicken</h3>
            <p>Green beans, cauliflower purée and herbs.</p>
          </article>
          <article>
            <h3>Brown butter sea bass</h3>
            <p>Warm kale, goat cheese and pumpkin seeds.</p>
          </article>
          <article>
            <h3>Rosemary ribeye</h3>
            <p>Fennel and cabbage slaw with lemon dressing.</p>
          </article>
          <article>
            <h3>Sage butter chicken</h3>
            <p>Brussels sprouts and crisp bacon.</p>
          </article>
          <article>
            <h3>Chicken with goat cheese</h3>
            <p>Roasted cauliflower, pecans and maple-style vinaigrette.</p>
          </article>
          <article>
            <h3>Butternut squash soup</h3>
            <p>Roasted squash, warming spices and cream or coconut milk. Portions and macros to be confirmed.</p>
          </article>
        </div>
      </section>

      <section className="section preview">
        <div className="preview-head">
          <h2>Upcoming events</h2>
          <a className="secondary" href="/events">
            Full calendar
          </a>
        </div>
        <div className="card-list compact">
          {events.map((event) => (
            <article className="info-card" key={event.id}>
              <div className="card-meta">
                <span className="pill">{event.host}</span>
                <span className="pill">{event.format === "Hybrid" ? "In-person / Online" : event.format}</span>
              </div>
              <h3>{event.title}</h3>
              <p className="when">{event.whenLabel}</p>
              <a className="secondary" href={event.href} {...(event.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                {event.hrefLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section preview">
        <div className="preview-head">
          <h2>Resource Directory</h2>
          <a className="secondary" href="/directory">
            View all listings
          </a>
        </div>
        <div className="card-list compact">
          {listings.map((listing) => (
            <article className="info-card" key={listing.id}>
              <div className="card-meta">
                <span className="pill">{listing.category}</span>
              </div>
              <h3>{listing.name}</h3>
              <p>{listing.location}</p>
              <p>{listing.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="community" id="community">
        <div className="community-inner">
          <h2>Community dinners &amp; coaching</h2>
          <div>
            <p>
              Get invitations to optional community dinners with other people practicing ketogenic diets and metabolic therapies. Share recipes, ideas and experiences, and get to know your neighbors.
            </p>
            <p>Metabolic therapy health coaching is also available separately, for people looking for additional non-clinical support.</p>
            <p>
              Looking further ahead, we hope to host more regular community dinners and, over time, a shared community house where people can cook, eat, and gather. Those ideas are still a vision, not a current program.
            </p>
          </div>
        </div>
      </section>

      <section className="section membership">
        <h2>Lifetime membership</h2>
        <div>
          <p>
            Founding members make a one-time, sliding-scale contribution for lifetime membership in the community. We want the contribution to be accessible and will discuss the amount before you join.
          </p>
          <p>Meals, optional coaching and any delivery charges are separate. Our meal pricing goal is under $20 per portion; costs will depend on the menu and shared expenses.</p>
        </div>
      </section>

      <section className="section founder" id="about">
        <h2>About Chris James</h2>
        <div>
          <p>
            After my own experience exploring metabolic therapy, I wanted to find a way to make the day-to-day work of ketogenic eating easier and more enjoyable. Cooking, shopping and planning can take a lot of energy, especially when life gets busy.
          </p>
          <p>
            Boston Keto Community is my experiment in sharing resources and connecting with people who are on a similar path. I would love for us to build something together that is sustainable, affordable and enjoyable.
          </p>
          <p className="signature">
            Chris James
            <br />
            <a href="https://chrisjames.co">chrisjames.co</a>
          </p>
        </div>
      </section>

      <section id="apply" className="apply">
        <div className="apply-copy">
          <h2>Apply to join</h2>
          <p>Boston Keto Community is a warm, grassroots place to connect with people practicing or exploring keto and metabolic therapies.</p>
          <p>Tell us a little about yourself and how you would like to take part — events, peer support, meals, volunteering, or the longer-term community house vision. We will follow up as the community takes shape.</p>
        </div>
        <div className="form-card">
          <ApplyForm />
        </div>
      </section>

      <section id="contact" className="contact section">
        <div>
          <h2>Contact Chris</h2>
          <p>Have a question about the meals, membership, coaching, events, or a potential collaboration? Get in touch.</p>
          <a className="profile-link" href="https://chrisjames.co">
            Visit Chris James’s website
          </a>
        </div>
        <div className="contact-card">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
