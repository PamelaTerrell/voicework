import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./Home.css";

const StorySubmissionForm = lazy(async () => ({
  default: (await import("@/components/StorySubmissionForm")).StorySubmissionForm,
}));

const flagship = {
  name: "Crime Recordings",
  href: "https://www.crimerecordings.com",
  description: "An independent public-record media archive providing access to original investigative recordings, images, and documents.",
  image: { src: "/images/crime-recordings-preview.jpg", alt: "Crime Recordings archive artwork", width: 1536, height: 1024 },
  action: "Explore the archive",
};

const ventures = [
  {
    name: "Wyrmfern Hall",
    href: "https://www.wyrmfernhall.com",
    description: "An immersive educational world where curiosity, imagination, and interactive challenges make learning an adventure. The live preview is in active development.",
    image: { src: "/images/wyrmfern-hall-crest.png", alt: "Wyrmfern Hall Fantasy Academy crest", width: 1254, height: 1254 },
    action: "Explore the live preview",
  },
  {
    name: "I Love You So Much",
    href: "https://apps.apple.com/us/app/i-love-you-so-much/id6810764631",
    description: "A mobile experience celebrating love, meaningful connections, and heartfelt expressions.",
    image: { src: "/images/i-love-you-so-much-preview.jpg", alt: "I Love You So Much app artwork", width: 1672, height: 941 },
    action: "View on the App Store",
  },
  {
    name: "Super Cleaning Lady",
    href: "https://www.supercleaninglady.com",
    description: "An original humorous entertainment universe inspired by everyday household adventures and the small victories of ordinary life.",
    image: { src: "/images/super-cleaning-lady.jpg", alt: "Super Cleaning Lady character artwork", width: 1448, height: 1086 },
    action: "Visit Super Cleaning Lady",
  },
  {
    name: "Vino Pairings",
    href: "https://www.vinopairings.com",
    description: "An approachable digital experience exploring wine, food pairings, and discovery.",
    image: { src: "/images/vino-pairings.webp", alt: "Vino Pairings artwork", width: 1448, height: 1086 },
    action: "Visit Vino Pairings",
  },
  {
    name: "Medicare Before You Switch",
    href: "https://www.medicarebeforeyouswitch.com",
    description: "Consumer-focused educational resources designed to support informed Medicare decisions.",
    image: { src: "/images/medicare-before-you-switch.jpg", alt: "Medicare Before You Switch website preview", width: 1672, height: 941 },
    action: "Visit Medicare Before You Switch",
  },
];

const services = [
  "Website and digital product development",
  "Concept-to-product development",
  "Creative direction and visual identity",
  "Interactive experiences",
  "Mobile and web applications",
  "Original storytelling and audio production",
];

function VentureCard({ venture, featured = false }: { venture: typeof flagship; featured?: boolean }) {
  return (
    <article className={featured ? "venture-card venture-flagship" : "venture-card"}>
      <img {...venture.image} className="venture-image" loading="lazy" decoding="async" />
      <div className="venture-copy">
        {featured && <p className="brand-label">Flagship venture</p>}
        <h3>{venture.name}</h3>
        <p className="brand-copy">{venture.description}</p>
        <a className="brand-link" href={venture.href} aria-label={featured ? "Explore the Crime Recordings archive" : undefined}>
          {venture.action}<ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  const location = useLocation();
  const storyDisclosure = useRef<HTMLDetailsElement>(null);
  const [storyFormRequested, setStoryFormRequested] = useState(location.hash === "#submit-story");
  const [sharing, setSharing] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  useLayoutEffect(() => {
    if (location.hash === "#submit-story" && storyDisclosure.current) {
      storyDisclosure.current.open = true;
    }
  }, [location]);

  async function shareFeaturedStory() {
    const shareUrl = `${window.location.origin}/#featured-story`;
    setSharing(true);
    setShareMessage("");
    try {
      if (navigator.share) {
        await navigator.share({
          title: "A Toast to the End of Us | Stabile USA Night Listener",
          text: "Discover this Night Listener story: A Toast to the End of Us.",
          url: shareUrl,
        });
        setShareMessage("Shared.");
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage("Link copied.");
      }
    } catch {
      setShareMessage("Unable to share right now.");
    } finally {
      setSharing(false);
    }
  }

  return (
    <div className="brand-home">
      <section className="brand-hero" aria-labelledby="home-hero-heading">
        <div className="brand-wrap brand-hero-grid">
          <div className="brand-hero-copy">
            <p className="brand-label">Stabile USA <span aria-hidden="true">/</span> Digital Media Brand</p>
            <h1 id="home-hero-heading">Creative ideas<br className="hidden xl:block" /> built to last.</h1>
            <p className="brand-copy">Stabile USA is an independent digital media brand creating original products, meaningful experiences, and purposeful technology. Our work brings together creativity, storytelling, education, and software development to transform ideas into experiences that serve a meaningful purpose.</p>
            <div className="brand-actions">
              <Link to="/#projects" className="brand-button">Explore Our Ventures <ArrowDown size={16} aria-hidden="true" /></Link>
              <Link to="/#services" className="brand-button brand-button-outline">Bring Your Vision to Life <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <img
            className="brand-art"
            src="/images/stabile-usa-brand.png"
            width={1672}
            height={941}
            alt="Stabile USA gold monogram between a mountain sunrise and a connected city at night."
            fetchPriority="high"
          />
        </div>
      </section>

      <section id="projects" className="brand-section brand-wrap" aria-labelledby="ventures-heading">
        <div className="brand-section-intro">
          <p className="brand-label">Our Digital Ventures</p>
          <h2 id="ventures-heading">Ideas brought to life.</h2>
          <p className="brand-copy">Explore a growing collection of original digital products, educational experiences, independent media, and creative ventures.</p>
        </div>
        <VentureCard venture={flagship} featured />
        <div className="ventures-grid">
          {ventures.map((venture) => <VentureCard key={venture.name} venture={venture} />)}
        </div>
      </section>

      <section id="creative-media" className="brand-section brand-media" aria-labelledby="media-heading">
        <div className="brand-wrap">
          <div className="brand-section-intro">
            <p className="brand-label">Creative Media</p>
            <h2 id="media-heading">The Human Experience</h2>
            <p className="brand-copy">The Human Experience is the creative and editorial division of Stabile USA. It explores the stories, emotions, relationships, and moments that shape our lives. Through original storytelling and creative media, we seek to recognize the extraordinary within ordinary experiences.</p>
          </div>
          <img
            className="brand-art mb-8 sm:mb-10"
            src="/images/human-experience-city-hero.webp"
            srcSet="/images/human-experience-city-hero-small.webp 836w, /images/human-experience-city-hero.webp 1672w"
            sizes="(max-width: 30rem) calc(100vw - 2rem), (max-width: 78rem) calc(100vw - 3rem), 75rem"
            width={1672}
            height={941}
            alt="A nighttime cityscape with illuminated apartment windows showing everyday life, next to the words “Every life is a story. Every story reveals something about the world.”"
            loading="lazy"
            decoding="async"
          />
          <article id="night-listener" className="night-listener-panel">
            <img
              className="brand-art"
              src="/images/night-listener-brand.png"
              width={1672}
              height={941}
              alt="Night Listener artwork with headphones, an open book, and a lantern by a moonlit window."
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>Night Listener</h3>
              <p className="brand-copy">Night Listener is an original audio storytelling experience exploring relationships, memories, private emotions, and the moments people carry long after an experience has passed.</p>
              <div className="brand-actions">
                <Link to="/listen" className="brand-button">Listen free <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link to="/#submit-story" className="brand-button brand-button-outline">Submit a story</Link>
              </div>
              <div className="brand-actions member-links">
                <Link to="/join" className="brand-link">Membership information</Link>
                <Link to="/members" className="brand-link">Member sign-in &amp; library</Link>
              </div>
            </div>
          </article>

          <article id="featured-story" className="featured-story">
            <img src="/images/toast-ep14.png" width={1122} height={1402} alt="" loading="lazy" decoding="async" />
            <div>
              <p className="brand-label">Featured members-only story</p>
              <h3>A Toast to the End of Us</h3>
              <p className="brand-copy">A quiet story about familiarity, contempt, eye rolls, and the small everyday criticisms that can slowly end a marriage.</p>
              <div className="brand-actions">
                <button type="button" onClick={shareFeaturedStory} disabled={sharing} className="brand-link">{sharing ? "Sharing..." : "Share this story"}</button>
                <Link to="/join" className="brand-link">Unlock this story <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
              {shareMessage && <p role="status" className="brand-copy mt-2">{shareMessage}</p>}
            </div>
          </article>

          <details
            ref={storyDisclosure}
            className="story-disclosure"
            open={location.hash === "#submit-story" || undefined}
            onToggle={(event) => {
              if (event.currentTarget.open) setStoryFormRequested(true);
            }}
          >
            <summary>
              <span>Share your experience</span>
              <Plus size={20} aria-hidden="true" />
            </summary>
            <div id="submit-story" className="story-disclosure-content">
              <div>
                <h3>What would you like the world to understand?</h3>
                <p className="brand-copy">Share a true story, a turning point, a misunderstanding, or something you still think about. Ordinary experiences can reveal extraordinary things about the world.</p>
                <p className="brand-copy">Stabile USA receives submissions for editorial review. Selected experiences may inspire an adapted, narrated story. Submitting does not publish your story or guarantee that it will be selected.</p>
                <div className="story-guidance">
                  <h4>Protecting people's stories</h4>
                  <p className="brand-copy">Please avoid addresses, phone numbers, private medical or financial details, and allegations about identifiable people. We may change names or identifying details if a story is selected for publication.</p>
                </div>
              </div>
              {storyFormRequested && (
                <Suspense fallback={<p role="status" className="brand-copy">Loading story form…</p>}>
                  <StorySubmissionForm />
                </Suspense>
              )}
            </div>
          </details>
        </div>
      </section>

      <section id="services" className="brand-section brand-wrap" aria-labelledby="services-heading">
        <div className="services-grid">
          <div>
            <p className="brand-label">Professional Services</p>
            <h2 id="services-heading">You bring the vision. We bring it to life.</h2>
            <p className="brand-copy">Have an idea for a website, digital product, or creative experience? Stabile USA brings together creative direction, product strategy, experience design, and software engineering to transform ideas into functioning digital experiences.</p>
            <div className="brand-actions">
              <a href="https://pamelajterrell.com/work-with-me" className="brand-button">Inquire about a project <ArrowUpRight size={16} aria-hidden="true" /></a>
              <Link to="/voice" className="brand-link">Voice &amp; Production <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <ul className="services-list">
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
        <article className="service-example">
          <div>
            <p className="brand-label">Vision to product</p>
            <h3>Wyrmfern Hall</h3>
          </div>
          <div>
            <p className="service-quote">A vision was presented to us, and we brought it to life.</p>
            <p className="brand-copy">Pamela J. Terrell led the creative and technical implementation, from the visual identity and illustrated world to the interactive challenges in the public preview.</p>
            <a href="https://pamelajterrell.com/projects/wyrmfern-hall" className="brand-link">Read the Wyrmfern Hall case study <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </article>
        <p className="community-credit">Pamela J. Terrell also volunteers as the website developer and maintainer for <a className="brand-link" href="https://www.pinkertonwilliams.org">Pinkerton-Williams DAV Chapter 18</a>, an independent veterans organization.</p>
      </section>

      <section id="about" className="brand-section brand-philosophy" aria-labelledby="about-heading">
        <div className="brand-wrap">
          <div className="brand-section-intro">
            <p className="brand-label">Brand Philosophy</p>
            <h2 id="about-heading">Independent minds. Purpose-driven creations.</h2>
            <p className="brand-copy">We believe technology should serve a purpose, creativity should have meaning, and the experiences we create should contribute something worthwhile to the world.</p>
          </div>
          <ul className="brand-pillars">
            <li>Creative ideas built to last.</li>
            <li>Advancing the human experience.</li>
            <li>Stories that inspire. Solutions that endure.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
