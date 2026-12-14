import type { Metadata } from 'next';
import Link from 'next/link';
import { Cta } from '@/components/Cta';
import { Faq } from '@/components/Faq';
import { Mockup } from '@/components/Mockup';
import { Pricing } from '@/components/Pricing';
import { faqsEn, industriesEn, problemsEn, projectsEn, reasonsEn, servicesEn, solutionsEn, stackEn, stepsEn, wa } from '@/lib/content-en';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta('/', {
  title: 'Custom App & Website Development in Bali',
  description: 'Custom business apps, booking systems, and websites in Bali. Plan your project, approve the design, and get weekly progress updates.',
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Local software studio in Badung, Bali</p>
            <h1>Custom apps &amp; websites for your business in Bali</h1>
            <p className="lead">From point of sale and bookings to inventory and automated reports, we build around the way your business works. Replace manual records with clear workflows you can track from your phone.</p>
            <div className="actions">
              <a className="btn big" href={wa('Hi DiginIdea, I would like to discuss my business needs.')}>Book a free consultation on WhatsApp</a>
              <Link className="btn ghost big" href="/#pricing">View plans</Link>
            </div>
            <p className="micro">No obligation. We usually reply within one business day.</p>
            <ul className="ticks"><li>Quotes tailored to your needs</li><li>Approve the design first</li><li>Bug-fix support</li><li>Weekly progress updates</li></ul>
          </div>
          <Mockup locale="en" />
        </div>
      </section>

      <section className="fit" aria-labelledby="good-fit">
        <div className="wrap">
          <h2 id="good-fit" className="label">Who we work with</h2>
          <ul className="chips big">
            {industriesEn.map(([name, slug]) => <li key={name}><Link href={`/${slug}/`}>{name}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap">
        <h2>Are these challenges familiar?</h2>
        <p className="sublead">Common problems we hear from business owners—and how software can help.</p>
        <div className="grid three">
          {problemsEn.map(([title, detail, fix, slug]) => (
            <article className="card problem" key={title}>
              <h3>{title}</h3><p>{detail}</p>
              <p className="fix"><b>With the right app:</b> {fix}</p>
              <Link href={`/${slug}/`}>Explore the solution →</Link>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="band">
        <div className="wrap">
          <h2>Solutions for the way you work</h2>
          <p className="sublead">Choose the option closest to your needs. Not sure yet? Tell us about it on WhatsApp.</p>
          <div className="grid two">
            {solutionsEn.map(solution => (
              <Link className="card link" key={solution.slug} href={`/${solution.slug}/`}>
                <small>{solution.nav}</small><h3>{solution.title}</h3><p>{solution.desc}</p><span>Learn more →</span>
              </Link>
            ))}
          </div>
          <h2 className="sub">What we can help with</h2>
          <div className="grid">
            {servicesEn.map(([title, detail]) => <article className="card" key={title}><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2>Why businesses choose DiginIdea</h2>
        <div className="grid four">
          {reasonsEn.map(([title, detail], i) => <article className="reason" key={title}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Selected projects</h2>
          <p className="sublead">From digital finance and logistics to agriculture and tourism.</p>
          <div className="grid three">
            {projectsEn.slice(0, 3).map(project => <article className="card" key={project.title}><small>{project.sector}</small><h3>{project.title}</h3><p>{project.desc}</p></article>)}
          </div>
          <p className="more"><Link href="/portfolio/">View all projects →</Link></p>
        </div>
      </section>

      <section id="pricing" className="wrap">
        <h2>Website and app plans</h2>
        <p className="sublead">Pricing depends on the features and scope. Tell us what you need so we can discuss the right approach and cost.</p>
        <Pricing locale="en" />
        <p className="included"><b>Every plan includes:</b> an initial consultation, design review before development, weekly updates, and bug-fix support.</p>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>How we work</h2>
          <ol className="steps">{stepsEn.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
          <details><summary>Technology stack (for technical teams)</summary><ul className="chips">{stackEn.map(tech => <li key={tech}>{tech}</li>)}</ul></details>
        </div>
      </section>

      <Faq items={faqsEn} locale="en" />
      <Cta locale="en" />
    </>
  );
}
